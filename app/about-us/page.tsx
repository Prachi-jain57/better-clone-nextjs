export const metadata = { title: "About Us | Better Clone" };

export default function AboutUs() {
  return (
    <div style={{paddingTop:36}}>
      <div className="badge">About us</div>
      <h1 style={{fontSize: 36, lineHeight:1.15, margin:"12px 0"}}>A modern approach to home financing</h1>
      <div className="grid" style={{gridTemplateColumns:"1fr", gap:24}}>
        <div className="card">
          <p style={{color:"#a7b2c2"}}>
            This page provides an overview of our mission and values in a style inspired by Better.com—clear, concise, and customer-first.
            Built purely for demonstration as part of a React + Next.js assessment.
          </p>
        </div>
        <div className="grid grid-2">
          <div className="card">
            <h3 style={{marginTop:0}}>Customer-first</h3>
            <p style={{color:"#a7b2c2"}}>Transparent pricing, no hidden fees, and straightforward guidance at each step.</p>
          </div>
          <div className="card">
            <h3 style={{marginTop:0}}>Built for speed</h3>
            <p style={{color:"#a7b2c2"}}>A streamlined online workflow avoids unnecessary delays and paperwork.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
