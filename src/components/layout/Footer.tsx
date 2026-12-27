'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Landmark, 
  Shield, TrendingUp, ChevronUp
} from 'lucide-react';
import { 
  FaLinkedinIn, 
  FaInstagram, 
  FaXTwitter, 
  FaYoutube, 
  FaWhatsapp
} from 'react-icons/fa6';
import InstitutionalTrustSignals from './InstitutionalTrustSignals';
import WhatsAppButton from '.././ui/whatsappbutton';


interface FooterProps {
  copyrightYear?: number;
}

const Footer: React.FC<FooterProps> = ({ copyrightYear }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/murivest-realty-group', icon: FaLinkedinIn },
    { name: 'Instagram', href: 'https://www.instagram.com/murivest_realty_group', icon: FaInstagram },
    { name: 'X', href: 'https://twitter.com/murivestrealty', icon: FaXTwitter },
    { name: 'YouTube', href: 'https://www.youtube.com/@murivestrealty', icon: FaYoutube },
    { name: 'WhatsApp', href: 'https://wa.me/254115277610', icon: FaWhatsapp },
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).$zoho = (window as any).$zoho || {};
      (window as any).$zoho.salesiq = (window as any).$zoho.salesiq || { ready: function() {} };

      const scriptId = 'zsiqscript';
      const scriptSrc = 'https://salesiq.zohopublic.com/widget?wc=siq8d0a379949e0072835c3186d3b3e2f2368fd652bd8160a511e2f63a1bdc4a5e4';

      if (!document.getElementById(scriptId)) {
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = scriptSrc;
        script.defer = true;
        document.body.appendChild(script);
      }
    }
  }, []);

  const year = copyrightYear ?? 2026;

  return (
    
    <footer className="bg-[#17251D] border-t border-[#8B7355]/20 relative">
      <InstitutionalTrustSignals />
      <WhatsAppButton />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#8B7355]/40 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16 py-12 lg:py-20">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-16 pb-12 border-b border-[#8B7355]/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <Image 
                src="/logo.webp" 
                alt="Murivest Group Ltd" 
                width={140} 
                height={44} 
                className="h-12 w-auto brightness-110"
              />
            </div>
            <h3 className="text-xl font-serif italic text-white mb-1">
              Murivest Group Ltd
            </h3>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#C9A87C] mb-5">
              The Concierge of Capital
            </p>
            <p className="text-[13px] text-[#F8F7F4]/75 font-light leading-relaxed mb-6 max-w-sm">
              Murivest Group Ltd is an international commercial real estate services and investment firm. We work across East Africa, the United Kingdom and other markets. We provide brokerage, property and asset management, and investment property services. All work is mandate-only, non-pooled and KYC/AML-verified.
            </p>
            
            {/* Credentials */}
            <div className="space-y-3 border-l border-[#8B7355]/30 pl-5">
              {[{
                  icon: Landmark,
                  text: "East Africa · United Kingdom · International"
                }, {
                  icon: Shield,
                  text: "Mandate-only · KYC/AML-verified"
                }, {
                  icon: TrendingUp,
                  text: "Grade A income-producing commercial assets"
                }].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-[11px] text-[#F8F7F4]/70 tracking-wide">
                  <item.icon size={14} className="text-[#8B7355]" strokeWidth={1.5} />
                  {item.text}
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2 mt-8">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 border border-[#8B7355]/20 hover:border-[#8B7355] flex items-center justify-center text-[#F8F7F4]/70 hover:text-[#C9A87C] transition-all duration-300"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Services */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#8B7355] font-medium mb-8 pb-3 border-b border-[#8B7355]/20">
                Services
              </h4>
              <ul className="space-y-3">
                {[{
                    to: "/commercial-real-estate", 
                    label: "Commercial Real Estate Services"
                  }, {
                    to: "/process", 
                    label: "Mandate Process"
                  }, {
                    to: "/representative-transactions", 
                    label: "Representative Transactions"
                  }, {
                    to: "/about", 
                    label: "About Murivest"
                  }, {
                    to: "/contact", 
                    label: "Contact the Desk"
                  }].map((link) => (
                  <li key={link.label}>
                    <Link href={link.to} className="text-[13px] text-[#F8F7F4]/75 hover:text-white transition-colors duration-300 font-light flex items-center group">
                      <span className="w-2 h-px bg-[#8B7355] mr-3 opacity-0 group-hover:opacity-100 transition-all group-hover:mr-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Market Intelligence */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#8B7355] font-medium mb-8 pb-3 border-b border-[#8B7355]/20">
                Market Intelligence
              </h4>
              <ul className="space-y-3">
                {[{
                    to: "/case-study-legacy", 
                    label: "Case Study"
                  }, {
                    to: "/kenya-economic-outlook", 
                    label: "Kenya Economic Outlook"
                  }, {
                    to: "/regulatory-updates", 
                    label: "Regulatory Updates"
                  }, {
                    to: "/reit-opportunities", 
                    label: "REIT Opportunities"
                  }, {
                    to: "/sector-performance", 
                    label: "Sector Analysis"
                  }, {
                    to: "/research", 
                    label: "Research Archive"
                  }].map((link) => (
                  <li key={link.label}>
                    <Link href={link.to} className="text-[13px] text-[#F8F7F4]/75 hover:text-white transition-colors duration-300 font-light flex items-center group">
                      <span className="w-2 h-px bg-[#8B7355] mr-3 opacity-0 group-hover:opacity-100 transition-all group-hover:mr-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Disclosures */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#8B7355] font-medium mb-8 pb-3 border-b border-[#8B7355]/20">
                Legal &amp; Disclosures
              </h4>
              <ul className="space-y-3">
                {[{
                    to: "/legal-compliance", 
                    label: "Compliance Framework"
                  }, {
                    to: "/terms", 
                    label: "Terms of Engagement"
                  }, {
                    to: "/privacy", 
                    label: "Privacy Policy"
                  }, {
                    to: "/governance-compliance", 
                    label: "Governance & Compliance"
                  }].map((link) => (
                  <li key={link.label}>
                    <Link href={link.to} className="text-[13px] text-[#F8F7F4]/75 hover:text-white transition-colors duration-300 font-light flex items-center group">
                      <span className="w-2 h-px bg-[#8B7355] mr-3 opacity-0 group-hover:opacity-100 transition-all group-hover:mr-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#8B7355]/10 border border-[#8B7355]/20 mb-12">
          {[{
              label: "Private Line",
              value: "+254 115 277 610",
              href: "tel:+254115277610"
            }, {
              label: "Deal Desk",
              value: "capital@murivest.com",
              href: "mailto:capital@murivest.com"
            }, {
              label: "Head Office",
              value: "4th Avenue Parklands, Diamond Plaza",
              href: "#"
            }, {
              label: "Operating Hours",
              value: "Mon–Fri · 08:00 – 18:00 EAT",
              href: "#"
            }].map((contact, i) => (
            <div key={i} className="bg-[#17251D] p-6 md:p-8 hover:bg-[#0E1A14] transition-colors duration-300 border border-transparent hover:border-[#8B7355]/30">
              <p className="text-[9px] tracking-[0.25em] uppercase text-[#8B7355] mb-2">{contact.label}</p>
              <a href={contact.href} className="text-[13px] md:text-[14px] text-[#F8F7F4] hover:text-[#C9A87C] transition-colors font-light">
                {contact.value}
              </a>
            </div>
          ))}
        </div>

        {/* Research References */}
        <div className="mb-12">
          <h5 className="text-[10px] tracking-[0.4em] uppercase text-[#8B7355] mb-8 text-center font-medium">
            Research &amp; Institutional References
          </h5>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {["KAREA", "NSE", "CBK", "KNBS", "AfDB", "World Bank Kenya", "EABC", "KEPSA"].map((partner) => (
              <span key={partner} className="text-[11px] tracking-[0.2em] uppercase text-[#F8F7F4]/50 hover:text-[#C9A87C] transition-colors cursor-default">
                {partner}
              </span>
            ))}
          </div>
          <p className="text-[9px] text-[#8B7355]/60 tracking-[0.15em] mt-5 text-center italic">
            Sources used in Murivest research. Details on request for qualified institutions.
          </p>
        </div>

        {/* Main Disclaimer */}
        <div className="mb-12 p-6 bg-[#17251D] border border-[#8B7355]/20">
          <p className="text-[11px] leading-relaxed text-[#F8F7F4]/70 text-center max-w-4xl mx-auto">
            <strong className="text-white">Important Notice:</strong> Murivest Group Ltd provides commercial real estate services: brokerage, property and asset management, and investment property services. We work across East Africa, the UK, the UAE and other markets. We do not give regulated financial advice. We do not offer regulated financial products or collective investment schemes. We do not pool capital. All work is by mandate only. We check KYC/AML before we start. We agree scope in writing. Do not make an investment decision based only on our materials. Get independent legal advice and do your own due diligence. Views on price are not formal valuations. Past results do not guarantee future results. All investments carry risk, including loss of capital.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pt-8 border-t border-[#8B7355]/10">
          
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6 text-[10px] tracking-[0.2em] uppercase text-[#F8F7F4]/70">
            <span>Nairobi</span>
            <span className="text-[#8B7355]/40">•</span>
            <span>London</span>
            <span className="text-[#8B7355]/40">•</span>
            <span>International Markets</span>
          </div>
          
          <div className="text-[9px] tracking-[0.2em] uppercase text-[#F8F7F4]/50">
            Murivest Group Ltd © {year} · All Rights Reserved
          </div>

          <div className="flex flex-wrap justify-center gap-4 lg:gap-6 text-[9px] tracking-[0.2em] uppercase">
            <Link href="/legal-compliance" className="text-[#F8F7F4]/70 hover:text-[#C9A87C] transition-colors">Compliance</Link>
            <span className="text-[#8B7355]/30">|</span>
            <Link href="/privacy" className="text-[#F8F7F4]/70 hover:text-[#C9A87C] transition-colors">Privacy</Link>
            <span className="text-[#8B7355]/30">|</span>
            <Link href="/terms" className="text-[#F8F7F4]/70 hover:text-[#C9A87C] transition-colors">Terms of Service</Link>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="absolute right-6 bottom-6 w-10 h-10 rounded-full border border-[#8B7355]/30 bg-[#17251D] hover:bg-[#8B7355]/10 flex items-center justify-center transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <ChevronUp size={16} className="text-[#C9A87C] group-hover:translate-y-[-2px] transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;