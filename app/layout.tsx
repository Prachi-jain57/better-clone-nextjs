import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Better Clone | React + Next.js",
  description: "Replica-inspired multi-page app (Home, About Us, Mortgage Calculator, Start) built with Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="container nav">
            <Link href="/" className="brand" aria-label="Better Clone Home">
              <Image src="/logo.svg" alt="BetterClone" width={120} height={32} priority />
            </Link>
            <nav className="links">
              <Link href="/about-us">About us</Link>
              <Link href="/mortgage-calculator">Mortgage calculator</Link>
              <Link href="/start" className="btn">Get started</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer>
          <div className="container">
            <div style={{display:'flex', justifyContent:'space-between', gap:16, flexWrap:'wrap'}}>
              <div><strong>Better Clone</strong><div><small className="muted">For demo & educational use</small></div></div>
              <div style={{display:'flex', gap:16}}>
                <a href="https://vercel.com" target="_blank" rel="noreferrer" className="badge">Deployed on Vercel</a>
                <span className="badge">Next.js + TS</span>
                <span className="badge">Responsive</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
