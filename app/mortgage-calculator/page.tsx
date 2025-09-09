"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { monthlyPayment } from "./utils";

export default function MortgageCalculator() {
  const params = useSearchParams();
  const router = useRouter();

  const [price, setPrice] = useState<number>(Number(params.get("price")) || 5000000);
  const [down, setDown] = useState<number>(Number(params.get("down")) || 1000000);
  const [rate, setRate] = useState<number>(Number(params.get("rate")) || 7.25);
  const [years, setYears] = useState<number>(Number(params.get("years")) || 30);
  const [taxes, setTaxes] = useState<number>(Number(params.get("taxes")) || 265);
  const [insurance, setInsurance] = useState<number>(Number(params.get("ins")) || 0);
  const [zip, setZip] = useState<string>(params.get("zip") || "");

  const principal = Math.max(price - down, 0);

  const basePI = useMemo(() => monthlyPayment(principal, rate, years), [principal, rate, years]);
  const piti = useMemo(() => basePI + (taxes || 0) + (insurance || 0), [basePI, taxes, insurance]);

  // sync query string
  useEffect(() => {
    const q = new URLSearchParams();
    q.set("price", String(price));
    q.set("down", String(down));
    q.set("rate", String(rate));
    q.set("years", String(years));
    q.set("taxes", String(taxes));
    if (insurance) q.set("ins", String(insurance));
    if (zip) q.set("zip", zip);
    router.replace(`/mortgage-calculator?${q.toString()}`);
  }, [price, down, rate, years, taxes, insurance, zip, router]);

  return (
    <div style={{paddingTop:36}}>
      <div className="badge">Mortgage calculator</div>
      <h1 style={{fontSize:32, margin:"10px 0 18px"}}>Estimate your monthly payment</h1>

      <div className="grid grid-2">
        <div className="card">
          <div className="field">
            <label>Home price (₹)</label>
            <input className="input" type="number" min={0} value={price} onChange={e=>setPrice(Number(e.target.value))}/>
          </div>
          <div className="field">
            <label>Down payment (₹)</label>
            <input className="input" type="number" min={0} value={down} onChange={e=>setDown(Number(e.target.value))}/>
          </div>
          <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div className="field">
              <label>Rate (%)</label>
              <input className="input" type="number" step="0.01" min={0} value={rate} onChange={e=>setRate(Number(e.target.value))}/>
            </div>
            <div className="field">
              <label>Term (years)</label>
              <input className="input" type="number" min={5} max={40} value={years} onChange={e=>setYears(Number(e.target.value))}/>
            </div>
          </div>
          <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div className="field">
              <label>Taxes (₹/mo)</label>
              <input className="input" type="number" min={0} value={taxes} onChange={e=>setTaxes(Number(e.target.value))}/>
            </div>
            <div className="field">
              <label>Insurance (₹/mo)</label>
              <input className="input" type="number" min={0} value={insurance} onChange={e=>setInsurance(Number(e.target.value))}/>
            </div>
          </div>
          <div className="field">
            <label>ZIP / PIN code</label>
            <input className="input" placeholder="421005" value={zip} onChange={e=>setZip(e.target.value)}/>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginTop:0}}>Results</h3>
          <div style={{display:'grid', gap:10}}>
            <Row label="Loan amount" value={`₹ ${principal.toLocaleString()}`} />
            <Row label="Principal & interest (PI)" value={`₹ ${Math.round(basePI).toLocaleString()}/mo`} />
            <Row label="Taxes + Insurance" value={`₹ ${Math.round((taxes||0)+(insurance||0)).toLocaleString()}/mo`} />
            <Row label="Estimated total (PITI)" value={`₹ ${Math.round(piti).toLocaleString()}/mo`} />
          </div>
          <p style={{color:"#8aa0b8", marginTop:12}}><small>Estimates only. For illustration purposes.</small></p>
        </div>
      </div>
    </div>
  );
}

function Row({label, value}:{label:string, value:string}){
  return (
    <div style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px dashed #223046'}}>
      <span style={{color:'#a7b2c2'}}>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
