"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "./Section";
import { DISCLOSURES } from "../_lib/site";

type Format = (n: number) => string;

function makeFormatter(currency: "AED" | "USD"): Format {
  return (n: number) =>
    `${currency} ${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function pct(n: number, digits = 2): string {
  if (!isFinite(n)) return "—";
  return `${n.toFixed(digits)}%`;
}

function num(v: FormDataEntryValue | null, fallback = 0): number {
  const n = parseFloat(String(v ?? "").replace(/,/g, ""));
  return isNaN(n) ? fallback : n;
}

const inputCls =
  "w-full border hairline-strong bg-transparent px-3 py-2.5 sm:px-3.5 text-[16px] sm:text-[14px] text-charcoal focus:outline-none focus:border-gold transition-colors tabular";
const labelCls = "mb-1.5 block text-[10.5px] sm:text-[11px] tracking-[0.14em] uppercase text-grey";

function Field({
  label,
  name,
  value,
  onChange,
  suffix,
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <span className="relative block">
        <input
          name={name}
          inputMode="decimal"
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
          placeholder="0"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-grey">{suffix}</span>
        )}
      </span>
    </label>
  );
}

function Result({
  label,
  value,
  tone = "gold",
}: {
  label: string;
  value: string;
  tone?: "gold" | "charcoal";
}) {
  return (
    <div className={`border ${tone === "gold" ? "border-gold bg-forest/5" : "hairline-grey bg-white"} px-4 py-3.5 sm:px-5 sm:py-4`}>
      <p className="text-[10px] sm:text-[10.5px] tracking-[0.2em] uppercase text-grey">{label}</p>
      <p
        className={`mt-1.5 font-display text-[length:var(--mvx-numeral-md)] leading-none ${tone === "gold" ? "text-forest" : "text-charcoal"}`}
      >
        {value}
      </p>
    </div>
  );
}

/* ————— Calculator definitions ————— */

type CalcState = Record<string, string>;

function CalcROI({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ price: "", sell: "", rent: "", costs: "", opex: "" });
  const setv = (k: string) => (v: string) => set((p) => ({ ...p, [k]: v }));
  const price = num(s.price), sell = num(s.sell), rent = num(s.rent), costs = num(s.costs), opex = num(s.opex);
  const invested = price + costs;
  const netProfit = (sell || price) - invested + (rent - opex);
  const roi = invested > 0 ? (netProfit / invested) * 100 : NaN;
  return (
    <CalcShell
      title="Commercial property ROI"
      formula="ROI = (Net profit ÷ Total capital invested) × 100"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Purchase price" name="price" value={s.price} onChange={setv("price")} />
          <Field label="Total acquisition costs" name="costs" value={s.costs} onChange={setv("costs")} />
          <Field label="Annual gross rent" name="rent" value={s.rent} onChange={setv("rent")} />
          <Field label="Annual operating costs" name="opex" value={s.opex} onChange={setv("opex")} />
          <Field label="Expected sale price" name="sell" value={s.sell} onChange={setv("sell")} suffix="optional" />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Return on investment" value={pct(roi)} />
          <Result label="Net profit (whole period)" value={fmt(netProfit)} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcGrossYield({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ price: "", rent: "" });
  const price = num(s.price), rent = num(s.rent) * 12;
  const y = price > 0 ? (rent / price) * 100 : NaN;
  return (
    <CalcShell
      title="Gross rental yield"
      formula="Gross yield = (Annual gross rent ÷ Purchase price) × 100"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Purchase price" name="price" value={s.price} onChange={(v) => set({ ...s, price: v })} />
          <Field label="Monthly gross rent" name="rent" value={s.rent} onChange={(v) => set({ ...s, rent: v })} />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Gross rental yield" value={pct(y)} />
          <Result label="Annual gross rent" value={fmt(rent)} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcNetYield({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ price: "", rent: "", vacancy: "", opex: "", capex: "" });
  const price = num(s.price), rent = num(s.rent) * 12, vac = num(s.vacancy), opex = num(s.opex), capex = num(s.capex);
  const noi = rent * (1 - vac / 100) - opex - capex;
  const y = price > 0 ? (noi / price) * 100 : NaN;
  return (
    <CalcShell
      title="Net rental yield"
      formula="Net yield = (NOI ÷ Purchase price) × 100 — after vacancy, operating costs and capital provision"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Purchase price" name="price" value={s.price} onChange={(v) => set({ ...s, price: v })} />
          <Field label="Monthly gross rent" name="rent" value={s.rent} onChange={(v) => set({ ...s, rent: v })} />
          <Field label="Vacancy allowance" name="vacancy" value={s.vacancy} onChange={(v) => set({ ...s, vacancy: v })} suffix="%" />
          <Field label="Annual operating costs" name="opex" value={s.opex} onChange={(v) => set({ ...s, opex: v })} />
          <Field label="Annual capital provision" name="capex" value={s.capex} onChange={(v) => set({ ...s, capex: v })} />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Net rental yield" value={pct(y)} />
          <Result label="Net operating income" value={fmt(noi)} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcCapRate({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ noi: "", value: "" });
  const noi = num(s.noi), value = num(s.value);
  const cr = value > 0 ? (noi / value) * 100 : NaN;
  return (
    <CalcShell
      title="Capitalisation rate"
      formula="Cap rate = NOI ÷ Current market value × 100"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Net operating income (annual)" name="noi" value={s.noi} onChange={(v) => set({ ...s, noi: v })} />
          <Field label="Current market value" name="value" value={s.value} onChange={(v) => set({ ...s, value: v })} />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Capitalisation rate" value={pct(cr)} />
          <Result label="Implied value at this NOI" value={cr > 0 ? fmt((noi / cr) * 100) : "—"} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcNOI({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ rent: "", other: "", vacancy: "", mgmt: "", opex: "" });
  const rent = num(s.rent) * 12, other = num(s.other) * 12, vac = num(s.vacancy), mgmt = num(s.mgmt), opex = num(s.opex);
  const noi = rent + other - rent * (vac / 100) - rent * (mgmt / 100) - opex;
  return (
    <CalcShell
      title="Net operating income"
      formula="NOI = Gross rental income + Other income − Vacancy − Management − Operating costs"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Monthly gross rent" name="rent" value={s.rent} onChange={(v) => set({ ...s, rent: v })} />
          <Field label="Monthly other income" name="other" value={s.other} onChange={(v) => set({ ...s, other: v })} />
          <Field label="Vacancy allowance" name="vacancy" value={s.vacancy} onChange={(v) => set({ ...s, vacancy: v })} suffix="%" />
          <Field label="Management fee" name="mgmt" value={s.mgmt} onChange={(v) => set({ ...s, mgmt: v })} suffix="% of rent" />
          <Field label="Annual operating costs" name="opex" value={s.opex} onChange={(v) => set({ ...s, opex: v })} />
        </div>
      }
      result={<Result label="Net operating income (annual)" value={fmt(noi)} />}
    />
  );
}

function CalcDSCR({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ noi: "", loan: "", rate: "", years: "" });
  const noi = num(s.noi), loan = num(s.loan), rate = num(s.rate) / 100 / 12, years = num(s.years, 0);
  const n = years * 12;
  const monthly = n > 0 && rate > 0 ? (loan * rate) / (1 - Math.pow(1 + rate, -n)) : n > 0 ? loan / n : NaN;
  const annual = monthly * 12;
  const dscr = annual > 0 ? noi / annual : NaN;
  return (
    <CalcShell
      title="Debt service coverage ratio"
      formula="DSCR = NOI ÷ Annual debt service (amortising instalment)"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Net operating income (annual)" name="noi" value={s.noi} onChange={(v) => set({ ...s, noi: v })} />
          <Field label="Loan amount" name="loan" value={s.loan} onChange={(v) => set({ ...s, loan: v })} />
          <Field label="Interest rate" name="rate" value={s.rate} onChange={(v) => set({ ...s, rate: v })} suffix="%" />
          <Field label="Term" name="years" value={s.years} onChange={(v) => set({ ...s, years: v })} suffix="years" />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="DSCR" value={isFinite(dscr) ? dscr.toFixed(2) + "×" : "—"} />
          <Result label="Annual debt service" value={fmt(annual)} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcLTV({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ loan: "", value: "" });
  const loan = num(s.loan), value = num(s.value);
  const ltv = value > 0 ? (loan / value) * 100 : NaN;
  return (
    <CalcShell
      title="Loan-to-value ratio"
      formula="LTV = Loan amount ÷ Asset value × 100"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Loan amount" name="loan" value={s.loan} onChange={(v) => set({ ...s, loan: v })} />
          <Field label="Asset value" name="value" value={s.value} onChange={(v) => set({ ...s, value: v })} />
        </div>
      }
      result={<Result label="Loan-to-value" value={pct(ltv, 1)} />}
    />
  );
}

function CalcResidual({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ gdv: "", hard: "", soft: "", finance: "", margin: "", area: "" });
  const gdv = num(s.gdv), hard = num(s.hard), soft = num(s.soft), fin = num(s.finance), margin = num(s.margin), area = num(s.area);
  const land = gdv - hard - soft - fin - margin;
  const perArea = area > 0 ? land / area : NaN;
  return (
    <CalcShell
      title="Residual land value"
      formula="Residual land value = Gross development value − (Hard costs + Soft costs + Finance + Developer margin)"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Gross development value" name="gdv" value={s.gdv} onChange={(v) => set({ ...s, gdv: v })} />
          <Field label="Hard construction costs" name="hard" value={s.hard} onChange={(v) => set({ ...s, hard: v })} />
          <Field label="Soft costs and fees" name="soft" value={s.soft} onChange={(v) => set({ ...s, soft: v })} />
          <Field label="Finance and carrying costs" name="finance" value={s.finance} onChange={(v) => set({ ...s, finance: v })} />
          <Field label="Developer margin" name="margin" value={s.margin} onChange={(v) => set({ ...s, margin: v })} />
          <Field label="Buildable area" name="area" value={s.area} onChange={(v) => set({ ...s, area: v })} suffix="sq m" />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Residual land value" value={fmt(land)} />
          <Result label="Residual per buildable sq m" value={isFinite(perArea) ? fmt(perArea) : "—"} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcBreakEven({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ rent: "", opex: "", debt: "" });
  const rent = num(s.rent) * 12, opex = num(s.opex) * 12, debt = num(s.debt) * 12;
  const be = rent > 0 ? ((opex + debt) / rent) * 100 : NaN;
  return (
    <CalcShell
      title="Break-even occupancy"
      formula="Break-even occupancy = (Operating costs + Debt service) ÷ Gross potential rent × 100"
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Monthly gross potential rent" name="rent" value={s.rent} onChange={(v) => set({ ...s, rent: v })} />
          <Field label="Monthly operating costs" name="opex" value={s.opex} onChange={(v) => set({ ...s, opex: v })} />
          <Field label="Monthly debt service" name="debt" value={s.debt} onChange={(v) => set({ ...s, debt: v })} />
        </div>
      }
      result={<Result label="Break-even occupancy" value={pct(be, 1)} />}
    />
  );
}

function CalcIRR({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({ y0: "", y1: "", y2: "", y3: "", y4: "", y5: "" });
  const flows = [num(s.y0), num(s.y1), num(s.y2), num(s.y3), num(s.y4), num(s.y5)];
  const used = flows.filter((v, i) => i === 0 || v !== 0 || String(s[`y${i}`] ?? "") !== "");
  const npv = (r: number) => used.reduce((acc, cf, t) => acc + cf / Math.pow(1 + r, t), 0);
  let irr = NaN;
  const lo = -0.9, hi = 10;
  const signOk = used.length >= 2 && npv(lo) * npv(hi) < 0;
  if (signOk) {
    let l = lo, h = hi;
    for (let i = 0; i < 200; i++) {
      const mid = (l + h) / 2;
      if (npv(l) * npv(mid) <= 0) h = mid;
      else l = mid;
    }
    irr = (l + h) / 2;
  }
  return (
    <CalcShell
      title="Internal rate of return"
      formula="IRR solves NPV = 0 over the equity cash-flow series (year 0 through year 5; outflows negative, inflows positive)"
      inputs={
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Year 0 — initial equity (negative)" name="y0" value={s.y0} onChange={(v) => set({ ...s, y0: v })} />
          <Field label="Year 1 net cash flow" name="y1" value={s.y1} onChange={(v) => set({ ...s, y1: v })} />
          <Field label="Year 2 net cash flow" name="y2" value={s.y2} onChange={(v) => set({ ...s, y2: v })} />
          <Field label="Year 3 net cash flow" name="y3" value={s.y3} onChange={(v) => set({ ...s, y3: v })} />
          <Field label="Year 4 net cash flow" name="y4" value={s.y4} onChange={(v) => set({ ...s, y4: v })} />
          <Field label="Year 5 — final year incl. sale proceeds" name="y5" value={s.y5} onChange={(v) => set({ ...s, y5: v })} />
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Internal rate of return" value={isFinite(irr) ? pct(irr * 100) : "—"} />
          <Result label="Series check" value={signOk ? "Valid sign series" : "Check cash-flow signs"} tone="charcoal" />
        </div>
      }
    />
  );
}

function CalcDifferentialReturns({ fmt }: { fmt: Format }) {
  const [s, set] = useState<CalcState>({
    price: "", acq: "", gri: "", other: "", vac: "", bad: "", mgmt: "",
    opex: "", capex: "", ltv: "", rate: "", years: "", exitCap: "", hold: "",
    growth: "", sellCosts: "",
  });
  const setv = (k: string) => (v: string) => set((p) => ({ ...p, [k]: v }));
  const p = {
    price: num(s.price), acqPct: num(s.acq), gri: num(s.gri), other: num(s.other),
    vac: num(s.vac), bad: num(s.bad), mgmt: num(s.mgmt), opex: num(s.opex),
    capex: num(s.capex), ltv: num(s.ltv), rate: num(s.rate), years: num(s.years),
    exitCap: num(s.exitCap), hold: num(s.hold), growth: num(s.growth), sellPct: num(s.sellCosts),
  };

  type Out = { noi: number; exitValue: number; em: number; coc: number };
  function compute(v: typeof p): Out {
    const vacancyLoss = v.gri * (v.vac / 100);
    const badDebt = v.gri * (v.bad / 100);
    const eri = v.gri + v.other - vacancyLoss - badDebt;
    const noi = eri - v.gri * (v.mgmt / 100) - v.opex - v.capex;
    const totalAcq = v.price * (1 + v.acqPct / 100);
    const debt = v.price * (v.ltv / 100);
    const equity = totalAcq - debt;
    const r = v.rate / 100 / 12;
    const n = v.years * 12;
    const monthly = n > 0 && r > 0 ? (debt * r) / (1 - Math.pow(1 + r, -n)) : n > 0 ? debt / n : 0;
    const annualDS = monthly * 12;
    const coc = equity > 0 ? ((noi - annualDS) / equity) * 100 : NaN;
    const hold = v.hold > 0 ? v.hold : 0;
    const futureNoi = noi * Math.pow(1 + v.growth / 100, hold);
    const exitValue = v.exitCap > 0 ? futureNoi / (v.exitCap / 100) : 0;
    const sellCosts = exitValue * (v.sellPct / 100);
    const paid = Math.min(hold * 12, n);
    const balance =
      n > 0 && r > 0
        ? (debt * (Math.pow(1 + r, n) - Math.pow(1 + r, paid))) / (Math.pow(1 + r, n) - 1)
        : n > 0
          ? debt * (1 - paid / n)
          : 0;
    const cumCF = (noi - annualDS) * hold;
    const em = equity > 0 ? (cumCF + exitValue - sellCosts - balance) / equity : NaN;
    return { noi, exitValue, em, coc };
  }

  const base = compute(p);
  const scenarios: { label: string; v: typeof p }[] = [
    { label: "Rent −10 per cent", v: { ...p, gri: p.gri * 0.9 } },
    { label: "Rent −20 per cent", v: { ...p, gri: p.gri * 0.8 } },
    { label: "Vacancy +5 points", v: { ...p, vac: p.vac + 5 } },
    { label: "Vacancy +10 points", v: { ...p, vac: p.vac + 10 } },
    { label: "Operating costs +15 per cent", v: { ...p, opex: p.opex * 1.15 } },
    { label: "Capital provision +50 per cent", v: { ...p, capex: p.capex * 1.5 } },
    { label: "Purchase price +5 per cent", v: { ...p, price: p.price * 1.05 } },
    { label: "Exit yield +50 basis points", v: { ...p, exitCap: p.exitCap + 0.5 } },
    { label: "Exit yield +100 basis points", v: { ...p, exitCap: p.exitCap + 1 } },
  ];

  const row = (label: string, o: Out, isBase = false) => (
    <div
      key={label}
      className={`grid grid-cols-[1.5fr_0.9fr_1fr_0.8fr_0.8fr] border-b hairline-grey last:border-b-0 ${isBase ? "bg-forest/5" : ""}`}
    >
      <p className="px-3 py-2.5 text-[12px] text-charcoal/80">{label}</p>
      <p className="px-3 py-2.5 text-[12px] tabular text-charcoal/80">{fmt(o.noi)}</p>
      <p className="px-3 py-2.5 text-[12px] tabular text-charcoal/80">{o.exitValue > 0 ? fmt(o.exitValue) : "—"}</p>
      <p className="px-3 py-2.5 text-[12px] tabular text-charcoal/80">
        {isFinite(o.em) ? o.em.toFixed(2) + "×" : "—"}
      </p>
      <p className="px-3 py-2.5 text-[12px] tabular text-charcoal/80">
        {isFinite(base.em) && isFinite(o.em) && label !== "Base case"
          ? (o.em - base.em >= 0 ? "+" : "") + (o.em - base.em).toFixed(2)
          : "—"}
      </p>
    </div>
  );

  return (
    <CalcShell
      title="Income, returns and sensitivity"
      formula="Income cascade: gross income − vacancy − bad debt = effective income; NOI after management, operating costs and capital provision. Returns on financed cost; exit on future NOI at the exit yield. Holding-year cash flow is held flat across the period (interest-amortising debt)."
      inputs={
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Acquisition price" name="price" value={s.price} onChange={setv("price")} />
            <Field label="Acquisition costs" name="acq" value={s.acq} onChange={setv("acq")} suffix="% of price" />
            <Field label="Gross rental income" name="gri" value={s.gri} onChange={setv("gri")} suffix="annual" />
          </div>
          <div className="grid gap-4 sm:grid-cols-4">
            <Field label="Other income" name="other" value={s.other} onChange={setv("other")} suffix="annual" />
            <Field label="Vacancy allowance" name="vac" value={s.vac} onChange={setv("vac")} suffix="%" />
            <Field label="Bad debt allowance" name="bad" value={s.bad} onChange={setv("bad")} suffix="%" />
            <Field label="Management fee" name="mgmt" value={s.mgmt} onChange={setv("mgmt")} suffix="% of rent" />
          </div>
          <div className="grid gap-4 sm:grid-cols-4">
            <Field label="Operating costs" name="opex" value={s.opex} onChange={setv("opex")} suffix="annual" />
            <Field label="Capital provision" name="capex" value={s.capex} onChange={setv("capex")} suffix="annual" />
            <Field label="Loan-to-value" name="ltv" value={s.ltv} onChange={setv("ltv")} suffix="%" />
            <Field label="Interest rate" name="rate" value={s.rate} onChange={setv("rate")} suffix="%" />
          </div>
          <div className="grid gap-4 sm:grid-cols-4">
            <Field label="Amortisation term" name="years" value={s.years} onChange={setv("years")} suffix="years" />
            <Field label="Exit capitalisation rate" name="exitCap" value={s.exitCap} onChange={setv("exitCap")} suffix="%" />
            <Field label="Holding period" name="hold" value={s.hold} onChange={setv("hold")} suffix="years" />
            <Field label="Annual NOI growth" name="growth" value={s.growth} onChange={setv("growth")} suffix="%" />
          </div>
          <Field label="Selling costs at exit" name="sellCosts" value={s.sellCosts} onChange={setv("sellCosts")} suffix="% of exit value" />
        </div>
      }
      result={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <Result label="Effective rental income" value={fmt(p.gri + p.other - p.gri * (p.vac / 100) - p.gri * (p.bad / 100))} />
            <Result label="Net operating income" value={fmt(base.noi)} />
            <Result label="Cash-on-cash return" value={pct(base.coc)} />
          </div>
          <div className="border hairline-grey">
            <div className="grid grid-cols-[1.5fr_0.9fr_1fr_0.8fr_0.8fr] border-b hairline-grey bg-forest/5">
              {["Scenario", "NOI (year 1)", "Exit value", "Equity multiple", "Δ multiple"].map((h) => (
                <p key={h} className="px-3 py-2 text-[10px] tracking-[0.14em] uppercase text-grey">
                  {h}
                </p>
              ))}
            </div>
            {row("Base case", base, true)}
            {scenarios.map((sc) => row(sc.label, compute(sc.v)))}
          </div>
          <p className="text-[11.5px] italic leading-relaxed text-grey">
            The sensitivity grid is module D of the Differential Underwriting methodology: rental
            reduction, vacancy increase, cost increases, acquisition-price changes and exit-yield
            expansion are each tested against the base case. Model outputs are assumptions in
            motion, not valuations.
          </p>
        </div>
      }
    />
  );
}

function CalcDifferentialWorksheet() {
  const TESTS = [
    {
      key: "thesis",
      t: "The investment thesis",
      prompt: "State why this asset, this emirate and this moment. What must be true for the thesis to hold?",
    },
    {
      key: "alternative",
      t: "The alternative explanation",
      prompt: "What competing explanation equally fits the evidence — and would change the decision?",
    },
    {
      key: "downside",
      t: "The downside scenario",
      prompt: "Underwrite the exit under the downside scenario: rent, vacancy, exit yield and timing all adverse.",
    },
    {
      key: "disconfirming",
      t: "The disconfirming evidence",
      prompt: "What evidence, if observed early, would tell you the thesis is breaking?",
    },
    {
      key: "unknown",
      t: "The most important unknown",
      prompt: "Name the single unknown that most changes the answer — and how it will be resolved.",
    },
    {
      key: "exit",
      t: "The exit risk",
      prompt: "Who buys this asset in each scenario, and what could make them absent?",
    },
  ];
  const [s, set] = useState<Record<string, string>>({});
  const filled = TESTS.filter((t) => (s[t.key] ?? "").trim().length > 0).length;
  return (
    <CalcShell
      title="Differential assessment worksheet"
      formula="Module E — the six differential tests, completed in writing before any offer is made. Entries remain in the browser; nothing is transmitted or stored."
      inputs={
        <div className="space-y-4">
          {TESTS.map((t, i) => (
            <label key={t.key} className="block">
              <span className={labelCls}>
                {String(i + 1).padStart(2, "0")} · {t.t}
              </span>
              <textarea
                name={t.key}
                value={s[t.key] ?? ""}
                onChange={(e) => set((p) => ({ ...p, [t.key]: e.target.value }))}
                placeholder={t.prompt}
                rows={2}
                className={`${inputCls} min-h-[72px] resize-y leading-relaxed`}
              />
            </label>
          ))}
        </div>
      }
      result={
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Assessment completeness" value={`${filled} of ${TESTS.length} tests completed`} />
          <Result
            label="Reading"
            value={filled === TESTS.length ? "All tests answered" : "Incomplete — every test must be answered"}
            tone={filled === TESTS.length ? "gold" : "charcoal"}
          />
        </div>
      }
    />
  );
}

function CalcShell({
  title,
  formula,
  inputs,
  result,
}: {
  title: string;
  formula: string;
  inputs: React.ReactNode;
  result: React.ReactNode;
}) {
  return (
    <div className="border hairline bg-pure">
      <div className="border-b hairline bg-forest/5 px-4 py-3.5 sm:px-6 sm:py-4">
        <p className="font-display text-[clamp(18px,3vw,22px)] text-charcoal">{title}</p>
        <p className="mt-1 text-[11.5px] sm:text-[12px] text-grey italic">{formula}</p>
      </div>
      <div className="px-4 py-5 sm:px-6 sm:py-6">
        {inputs}
        <div className="mt-5 sm:mt-6">{result}</div>
        <p className="mt-5 sm:mt-6 border-l-2 hairline pl-3.5 sm:pl-4 text-[11.5px] sm:text-[12px] leading-relaxed text-grey italic">
          {DISCLOSURES.calculator}
        </p>
      </div>
    </div>
  );
}

const CALC_LIST = [
  "Commercial property ROI",
  "Gross rental yield",
  "Net rental yield",
  "Capitalisation rate",
  "Net operating income",
  "Income, returns and sensitivity",
  "Debt service coverage ratio",
  "Loan-to-value ratio",
  "Residual land value",
  "Break-even occupancy",
  "Internal rate of return",
  "Differential assessment worksheet",
];

export function CalculatorsLab() {
  const [tab, setTab] = useState(0);
  const [currency, setCurrency] = useState<"AED" | "USD">("AED");
  const fmt = useMemo(() => makeFormatter(currency), [currency]);

  const calculators = [
    <CalcROI key="roi" fmt={fmt} />,
    <CalcGrossYield key="gy" fmt={fmt} />,
    <CalcNetYield key="ny" fmt={fmt} />,
    <CalcCapRate key="cr" fmt={fmt} />,
    <CalcNOI key="noi" fmt={fmt} />,
    <CalcDifferentialReturns key="diff-returns" fmt={fmt} />,
    <CalcDSCR key="dscr" fmt={fmt} />,
    <CalcLTV key="ltv" fmt={fmt} />,
    <CalcResidual key="rlv" fmt={fmt} />,
    <CalcBreakEven key="be" fmt={fmt} />,
    <CalcIRR key="irr" fmt={fmt} />,
    <CalcDifferentialWorksheet key="diff-ws" />,
  ];

  return (
    <div>
      <SectionHeading eyebrow="Murivest UAE · Financial Intelligence" title="The Financial Laboratory" />
      <p className="mt-5 md:mt-6 max-w-[80ch] text-[14px] sm:text-[15px] leading-[1.85] text-grey">
        Professional-grade calculators for commercial property returns, yields, debt, development,
        land value and differential underwriting. Each tool states its formula, validates its
        inputs and applies the illustrative-versus-verified distinction: results are analytical
        aids, not valuations, offers or investment advice.
      </p>

      <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
        <span className="text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase text-grey">Denomination</span>
        {(["AED", "USD"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            className={`min-h-[40px] border px-3.5 sm:px-4 py-2 text-[10.5px] sm:text-[11px] tracking-[0.16em] uppercase transition-colors ${
              currency === c ? "border-gold bg-forest text-champagne" : "hairline-grey text-grey hover:border-gold"
            }`}
            aria-pressed={currency === c}
          >
            {c}
          </button>
        ))}
        <span className="basis-full sm:basis-auto text-[11px] sm:text-[11.5px] text-grey italic">
          Figures are computed in the selected denomination. At the peg of AED 3.6725 per USD, no
          further conversion is applied.
        </span>
      </div>

      <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 sm:gap-2.5" role="tablist" aria-label="Calculators">
        {CALC_LIST.map((c, i) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={`min-h-[40px] border px-3 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-colors ${
              tab === i
                ? "border-gold bg-gold text-forest"
                : "hairline-grey text-charcoal/70 hover:border-gold hover:text-forest"
            }`}
          >
            {String(i + 1).padStart(2, "0")} · {c}
          </button>
        ))}
      </div>

      <div className="mt-6 sm:mt-8" role="tabpanel">
        {calculators[tab]}
      </div>

      <p className="mt-6 sm:mt-8 max-w-[86ch] text-[12px] sm:text-[12.5px] leading-relaxed text-grey italic">
        The income, returns and sensitivity calculator implements the Differential Underwriting
        framework&rsquo;s income cascade, financing and scenario-testing modules; the differential
        assessment worksheet runs the six tests — thesis, alternative explanation, downside,
        disconfirming evidence, the most important unknown and exit risk. Inputs are unverified by
        definition; verify all inputs against the legal pack and independent professional advice.
      </p>
    </div>
  );
}
