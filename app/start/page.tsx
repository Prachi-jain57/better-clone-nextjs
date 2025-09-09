"use client";

import { useState } from "react";

export const metadata = { title: "Start | Better Clone" };

export default function Start() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "Primary residence",
    employment: "Salaried",
    consent: false
  });

  const next = () => setStep(s => Math.min(s+1, 3));
  const back = () => setStep(s => Math.max(s-1, 1));

  const update = (k: string, v: any) => setForm(prev => ({...prev, [k]: v}));

  return (
    <div style={{paddingTop:36}}>
      <div className="badge">Start</div>
      <h1 style={{fontSize:32, margin:"10px 0 18px"}}>Get started in a few simple steps</h1>

      <div className="card">
        <Progress step={step} />
        {step === 1 && (
          <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div className="field"><label>Full name</label><input className="input" value={form.name} onChange={e=>update("name", e.target.value)} placeholder="Prachi Jain" /></div>
            <div className="field"><label>Email</label><input className="input" value={form.email} onChange={e=>update("email", e.target.value)} placeholder="prachi@example.com" /></div>
            <div className="field"><label>Phone</label><input className="input" value={form.phone} onChange={e=>update("phone", e.target.value)} placeholder="+91 98xxxxxxx" /></div>
          </div>
        )}
        {step === 2 && (
          <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div className="field">
              <label>Property use</label>
              <select className="input" value={form.propertyType} onChange={e=>update("propertyType", e.target.value)}>
                <option>Primary residence</option>
                <option>Investment property</option>
                <option>Second home</option>
              </select>
            </div>
            <div className="field">
              <label>Employment</label>
              <select className="input" value={form.employment} onChange={e=>update("employment", e.target.value)}>
                <option>Salaried</option>
                <option>Self-employed</option>
                <option>Student</option>
                <option>Other</option>
              </select>
            </div>
            <div className="field" style={{gridColumn:'1/-1'}}>
              <label style={{display:'flex', alignItems:'center', gap:10}}>
                <input type="checkbox" checked={form.consent} onChange={e=>update("consent", e.target.checked)} />
                <span>I agree to be contacted with updates about my application.</span>
              </label>
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <h3 style={{marginTop:0}}>Review</h3>
            <ul style={{lineHeight:1.9, color:"#a7b2c2"}}>
              <li><strong>Name:</strong> {form.name || "—"}</li>
              <li><strong>Email:</strong> {form.email || "—"}</li>
              <li><strong>Phone:</strong> {form.phone || "—"}</li>
              <li><strong>Property use:</strong> {form.propertyType}</li>
              <li><strong>Employment:</strong> {form.employment}</li>
              <li><strong>Consent:</strong> {form.consent ? "Yes" : "No"}</li>
            </ul>
            <p style={{color:"#8aa0b8"}}><small>This is a demo form. No data is sent anywhere.</small></p>
          </div>
        )}

        <div style={{display:'flex', justifyContent:'space-between', marginTop:12}}>
          <button className="btn ghost" onClick={back} disabled={step===1} aria-disabled={step===1}>Back</button>
          {step < 3 ? (
            <button className="btn" onClick={next}>Continue</button>
          ) : (
            <a className="btn" href="/mortgage-calculator">Calculate payments</a>
          )}
        </div>
      </div>
    </div>
  );
}

function Progress({step}:{step:number}){
  return (
    <div style={{display:'grid', gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:16}}>
      {[1,2,3].map(n => (
        <div key={n} style={{
          height:8, borderRadius:999, background: n<=step ? "linear-gradient(90deg,#0B7A66,#0ea081)" : "#1c2840"
        }} />
      ))}
    </div>
  )
}
