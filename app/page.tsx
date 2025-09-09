import Link from "next/link";

export default function Home() {
  return (
    <div style={{paddingTop: 36}}>
      <section className="grid grid-2" style={{alignItems:'center'}}>
        <div>
          <div className="badge">Home</div>
          <h1 style={{fontSize: 44, lineHeight:1.1, margin: "12px 0 12px"}}>
            Finance your dream home with transparent rates and zero pressure.
          </h1>
          <p style={{color:"#a7b2c2", fontSize:18, marginBottom:18}}>
            A clean, responsive replica-inspired layout of Better.com built with Next.js. Explore our calculator, learn about us, or jump right into the quick start flow.
          </p>
          <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
            <Link href="/start" className="btn">Start your application</Link>
            <Link href="/mortgage-calculator" className="btn ghost">Try calculator</Link>
          </div>
          <p style={{marginTop:18}}><small className="muted">Note: Demo project for assessment. Not affiliated with Better.com.</small></p>
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>Quick Rate Preview</h3>
          <form className="grid" action="/mortgage-calculator">
            <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12}}>
              <div className="field">
                <label>Home price (₹)</label>
                <input className="input" name="price" type="number" min="0" placeholder="50,00,000" required />
              </div>
              <div className="field">
                <label>Down payment (₹)</label>
                <input className="input" name="down" type="number" min="0" placeholder="10,00,000" required />
              </div>
            </div>
            <div className="grid" style={{gridTemplateColumns:"1fr 1fr 1fr", gap:12}}>
              <div className="field">
                <label>Rate (%)</label>
                <input className="input" name="rate" type="number" step="0.01" min="0" placeholder="7.25" />
              </div>
              <div className="field">
                <label>Term (years)</label>
                <input className="input" name="years" type="number" min="5" max="40" placeholder="30" />
              </div>
              <div className="field">
                <label>Taxes (₹/mo)</label>
                <input className="input" name="taxes" type="number" min="0" placeholder="265" />
              </div>
            </div>
            <button className="btn" type="submit">Open full calculator</button>
          </form>
        </div>
      </section>
      <section style={{marginTop: 40}} className="grid grid-2">
        <div className="card">
          <h3 style={{marginTop:0}}>Simple, fast, online</h3>
          <p style={{color:"#a7b2c2"}}>
            Complete your mortgage steps online with a streamlined, modern interface. This demo focuses on responsive layout and interactive components.
          </p>
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>Upfront numbers</h3>
          <p style={{color:"#a7b2c2"}}>
            Use our calculator to estimate monthly payments with principal, interest, taxes, and insurance (PITI). Adjust rate, term, and down payment dynamically.
          </p>
        </div>
      </section>
    </div>
  );
}
