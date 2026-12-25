import { NextRequest, NextResponse } from 'next/server';
import { after } from 'next/server';
import nodemailer from 'nodemailer';
import { createAdminClient } from '@/lib/supabase/admin';
import { z } from 'zod';
import {
  detectCountryFromUrl,
  getCountryName,
  isDeskCountryCode,
} from '@/lib/countries';

// ---------------------------------------------------------------------------
// 1. Validation schema — required fields, email format, hard length caps.
//    `country` is the market/desk of interest; `country_of_residence` is the
//    visitor's own country. Both are validated / normalised server-side.
//    `website` is the honeypot.
// ---------------------------------------------------------------------------
const contactSchema = z.object({
  country:               z.string().max(8).optional().or(z.literal('')),
  country_of_residence:  z.string().max(8).optional().or(z.literal('')),
  subject:               z.string().max(120).optional().or(z.literal('')),
  name:                  z.string().min(1).max(120),
  email:                 z.string().email().max(254),
  phone:                 z.string().max(40).optional().or(z.literal('')),
  company:               z.string().max(160).optional().or(z.literal('')),
  message:               z.string().max(5000).optional().or(z.literal('')),
  investment_range:      z.string().max(80).optional().or(z.literal('')),
  property_type:         z.string().max(80).optional().or(z.literal('')),
  budget:                z.string().max(80).optional().or(z.literal('')),
  objectives:            z.string().max(1000).optional().or(z.literal('')),
  page_url:              z.string().max(500).optional().or(z.literal('')),
  referrer:              z.string().max(500).optional().or(z.literal('')),
  source:                z.string().max(80).optional().or(z.literal('')),
  medium:                z.string().max(80).optional().or(z.literal('')),
  campaign:              z.string().max(120).optional().or(z.literal('')),
  marketing_consent:     z.boolean().optional().default(false),
  website:               z.string().max(500).optional().or(z.literal('')), // honeypot
});

// ---------------------------------------------------------------------------
// 2. Rate limit — in-memory per IP. Fine for a single instance; move to
//    Upstash Redis when you deploy to multiple instances.
// ---------------------------------------------------------------------------
const hits = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

// ---------------------------------------------------------------------------
// HTML escaping — every piece of user input is escaped BEFORE it touches
// an email template. Never interpolate raw user input into HTML.
// ---------------------------------------------------------------------------
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------------------------------------------------------------------
// Normalise the many legacy form payload shapes (country pages, UK forms,
// UAE institutional form, etc.) into one canonical request shape.
// ---------------------------------------------------------------------------
type RawBody = Record<string, unknown>;

function asString(value: unknown, max = 5000): string {
  if (value === null || value === undefined) return '';
  const text = typeof value === 'string' ? value : String(value);
  return text.trim().slice(0, max);
}

function normaliseBody(body: unknown): RawBody {
  const raw: RawBody =
    body && typeof body === 'object' && !Array.isArray(body) ? (body as RawBody) : {};

  return {
    country: asString(raw.country ?? raw.country_code ?? raw.market, 8),
    country_of_residence: asString(
      raw.country_of_residence ?? raw.countryOfResidence ?? raw.residence,
      8
    ),
    subject: asString(
      raw.subject ?? raw.inquiry_type ?? raw.inquiryType ?? raw.enquiry_type ?? raw.mandateType,
      120
    ),
    name: asString(raw.name ?? raw.fullName, 120),
    email: asString(raw.email, 254),
    phone: asString(raw.phone, 40),
    company: asString(raw.company ?? raw.organization ?? raw.organisation, 160),
    message: asString(raw.message, 5000),
    investment_range: asString(raw.investment_range ?? raw.investmentRange, 80),
    property_type: asString(raw.property_type ?? raw.propertyType ?? raw.mandateType, 80),
    budget: asString(raw.budget, 80),
    objectives: asString(raw.objectives ?? raw.timeline, 1000),
    page_url: asString(raw.page_url ?? raw.pageUrl, 500),
    referrer: asString(raw.referrer, 500),
    source: asString(raw.source, 80),
    medium: asString(raw.medium, 80),
    campaign: asString(raw.campaign, 120),
    marketing_consent: raw.marketing_consent === true || raw.marketingConsent === true,
    website: asString(raw.website, 500),
  };
}

// ---------------------------------------------------------------------------
// Country-specific confirmation copy + config.
// ---------------------------------------------------------------------------
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.murivest.com';

const COUNTRY_CONFIG: Record<string, {
  name: string; currency: string; office: string;
  phone: string; regionNote: string;
}> = {
  KE: {
    name: 'Kenya', currency: 'KES',
    office: '14th Floor, The Lofts, Riverside Drive, Parklands, Nairobi',
    phone: '+254 115 277 610',
    regionNote: 'our curated portfolio of prime Kenyan residential and commercial opportunities',
  },
  GB: {
    name: 'United Kingdom', currency: 'GBP',
    office: '12 Berkeley Square, Mayfair, London W1J 6BS',
    phone: '+44 7864 855742',
    regionNote: 'our international portfolio and UK investor advisory services',
  },
  US: {
    name: 'United States', currency: 'USD',
    office: 'Nairobi office — serving US investors remotely',
    phone: '+254 115 277 610',
    regionNote: 'our international portfolio dedicated to US-based investors',
  },
  AE: {
    name: 'United Arab Emirates', currency: 'AED',
    office: 'Nairobi office — serving GCC investors remotely',
    phone: '+254 115 277 610',
    regionNote: 'our portfolio of income-generating opportunities for GCC-based investors',
  },
  SG: {
    name: 'Singapore', currency: 'SGD',
    office: '1 Raffles Place, #24-01, Singapore 048616',
    phone: '+65 6123 4567',
    regionNote: 'our Singapore and Asia Pacific institutional advisory desk',
  },
  NG: {
    name: 'Nigeria', currency: 'NGN',
    office: 'Nairobi office — serving West African investors remotely',
    phone: '+254 115 277 610',
    regionNote: 'our portfolio of opportunities for West African investors',
  },
  XX: {
    name: 'International', currency: 'USD',
    office: 'Nairobi office — serving international investors remotely',
    phone: '+254 115 277 610',
    regionNote: 'our international portfolio and cross-border advisory services',
  },
};

function emailShell(title: string, inner: string): string {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${title}</title></head>
<body style="margin:0;padding:0;background:#f8f7f4;font-family:Georgia,serif;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;">
    <div style="background:#0B3D2E;padding:32px;text-align:center;">
      <img src="${SITE_URL}/logo.webp" alt="Murivest Group Ltd" style="max-height:56px;" />
    </div>
    ${inner}
    <div style="padding:24px 32px;background:#f8f7f4;font-size:12px;color:#5A5A5A;text-align:center;">
      Murivest Group Ltd · All communications are handled in strict confidence.
    </div>
  </div>
</body></html>`;
}

async function sendEmails(payload: {
  reference: string; name: string; email: string; phone: string;
  country: string; countryOfResidence: string; subject: string; company: string;
  message: string; investment_range: string; property_type: string;
}) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '465', 10),
    secure: parseInt(process.env.SMTP_PORT || '465', 10) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const cfg = COUNTRY_CONFIG[payload.country] ?? {
    ...COUNTRY_CONFIG.XX,
    name: getCountryName(payload.country),
  };

  const safe = {
    reference: escapeHtml(payload.reference),
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    phone: escapeHtml(payload.phone || '—'),
    company: escapeHtml(payload.company || '—'),
    subject: escapeHtml(payload.subject || 'General inquiry'),
    country: escapeHtml(cfg.name),
    residence: escapeHtml(getCountryName(payload.countryOfResidence)),
    message: escapeHtml(payload.message || '—').replace(/\n/g, '<br>'),
    investment_range: escapeHtml(payload.investment_range || '—'),
    property_type: escapeHtml(payload.property_type || '—'),
  };

  // --- internal team notification (summary + reference, no bulk data) ---
  const teamHtml = emailShell(
    `New ${cfg.name} enquiry ${payload.reference}`,
    `<div style="padding:32px;">
      <h1 style="font-size:22px;color:#2C2C2C;margin:0 0 20px;">New Enquiry — ${safe.country}</h1>
      <table style="width:100%;font-size:14px;color:#2C2C2C;border-collapse:collapse;">
        <tr><td style="padding:6px 0;color:#8B7355;">Reference</td><td><strong>${safe.reference}</strong></td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Type</td><td>${safe.subject}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Name</td><td>${safe.name}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Email</td><td>${safe.email}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Phone</td><td>${safe.phone}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Company</td><td>${safe.company}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Market of Interest</td><td>${safe.country}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Country of Residence</td><td>${safe.residence}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Range</td><td>${safe.investment_range}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Property Type</td><td>${safe.property_type}</td></tr>
        <tr><td style="padding:6px 0;color:#8B7355;">Message</td><td>${safe.message}</td></tr>
      </table>
      <p style="margin-top:24px;font-size:13px;color:#5A5A5A;">
        View the full record in Operations once routed (reference ${safe.reference}).
      </p>
    </div>`
  );

  await transporter.sendMail({
    from: `"Murivest Group Ltd" <${process.env.SMTP_USER}>`,
    to: process.env.NOTIFICATION_ADMIN_EMAIL || 'capital@murivest.com',
    subject: `New ${cfg.name} enquiry — ${payload.reference}`,
    text: `New enquiry ${payload.reference}\nType: ${payload.subject}\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nCompany: ${payload.company}\nMarket: ${cfg.name}\nResidence: ${getCountryName(payload.countryOfResidence)}\nRange: ${payload.investment_range}\nMessage: ${payload.message}`,
    html: teamHtml,
  });

  // --- investor confirmation — country-specific copy, no return claims ---
  const confirmHtml = emailShell(
    `Thank you for contacting Murivest Group Ltd — ${payload.reference}`,
    `<div style="padding:32px;">
      <h1 style="font-size:24px;color:#2C2C2C;margin:0 0 8px;">Thank You, ${safe.name}</h1>
      <p style="color:#5A5A5A;font-size:14px;">Your enquiry reference is <strong style="color:#0B3D2E;">${safe.reference}</strong>.</p>
      <p style="color:#5A5A5A;font-size:14px;line-height:1.8;">
        A senior advisor for our ${escapeHtml(cfg.name)} desk will contact you within 48 hours to discuss
        ${escapeHtml(cfg.regionNote)}. All communications are held in strict confidence.
      </p>
      <p style="color:#5A5A5A;font-size:14px;line-height:1.8;">
        <strong>${escapeHtml(cfg.office)}</strong><br/>
        Tel: ${escapeHtml(cfg.phone)}
      </p>
    </div>`
  );

  await transporter.sendMail({
    from: `"Murivest Group Ltd" <${process.env.SMTP_USER}>`,
    to: payload.email,
    subject: `Murivest Group Ltd — enquiry received (${payload.reference})`,
    text: `Dear ${payload.name},\n\nThank you for contacting Murivest Group Ltd. Your reference is ${payload.reference}.\nA senior advisor for our ${cfg.name} desk will contact you within 48 hours.\n\nMurivest Group Ltd`,
    html: confirmHtml,
  });
}

// ---------------------------------------------------------------------------
// 3. POST handler — validate -> insert (one transaction via RPC) -> return
//    reference. Emails run in after() and NEVER block or fail the response.
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  const supabase = createAdminClient();
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many submissions. Please try again later.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(normaliseBody(body));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please check the highlighted fields and try again.' }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot: bots fill the invisible "website" field — silently accept, do nothing.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  // Server-authoritative page_url: ignore any page_url the client sends and
  // use the real Referer header instead (fallback: header-provided page_url).
  const referrerHeader = request.headers.get('referer') || '';

  // Country of interest defaults to the site the enquiry came from, e.g.
  // /usa -> US, murivest.co.ke -> KE, /singapore -> SG. Never trust an
  // unsupported code from the client.
  let country = (data.country || '').toUpperCase();
  if (!isDeskCountryCode(country)) {
    country =
      detectCountryFromUrl(referrerHeader, '') ||
      detectCountryFromUrl(data.page_url, '') ||
      detectCountryFromUrl(request.url, 'KE');
  }

  // Country of residence: keep the visitor's ISO code when present, otherwise
  // fall back to the market country (except the "Other" pseudo-desk).
  let residence = (data.country_of_residence || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(residence)) {
    residence = country === 'XX' ? 'KE' : country;
  }

  const subject = data.subject || 'General inquiry';

  const { data: result, error } = await supabase.rpc('submit_inquiry', {
    p_country_code:          country,
    p_country_of_residence:  residence,
    p_subject:               subject,
    p_name:                  data.name,
    p_email:                 data.email,
    p_phone:                 data.phone || null,
    p_message:               data.message || null,
    p_investment_range:      data.investment_range || null,
    p_property_type:         data.property_type || null,
    p_budget:                data.budget || null,
    p_objectives:            data.objectives || null,
    p_page_url:              referrerHeader || data.page_url || null,
    p_referrer:              data.referrer || referrerHeader || null,
    p_source:                data.source || null,
    p_medium:                data.medium || null,
    p_campaign:              data.campaign || null,
    p_company:               data.company || null,
    p_marketing_consent:     data.marketing_consent ?? false,
  });

  if (error || !result) {
    console.error('submit_inquiry failed:', error);
    return NextResponse.json(
      { error: 'Failed to submit your inquiry. Please try again.' },
      { status: 500 }
    );
  }

  const { reference } = result as { id: string; reference: string };

  // Fire-and-forget AFTER the response is sent. An SMTP failure is logged,
  // never thrown, and never rolls back the saved inquiry.
  after(async () => {
    try {
      await sendEmails({
        reference,
        name: data.name,
        email: data.email,
        phone: data.phone || '',
        company: data.company || '',
        country,
        countryOfResidence: residence,
        subject,
        message: data.message || '',
        investment_range: data.investment_range || '',
        property_type: data.property_type || '',
      });
    } catch (err) {
      console.error('Post-submission email failed (inquiry saved):', err);
    }
  });

  return NextResponse.json({ ok: true, reference }, { status: 200 });
}
