import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Logistics & Warehousing Analytics", description: "Interactive warehouse inventory analytics." };
const links = [["/#capabilities","Capabilities"],["/#solutions","Solutions"],["/#why","Why us"],["/#faq","FAQ"]];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth"><body>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="text-lg font-extrabold">LogiSight</Link>
          <div className="order-last flex w-full justify-between gap-6 text-sm md:order-none md:w-auto">
            {links.map(([h, t]) => <Link key={h} href={h} className="hover:text-[#2463C5]">{t}</Link>)}
          </div>
          <Link href="/dashboard" className="btn text-sm">Open dashboard</Link>
        </nav>
      </header>
      {children}
      <footer className="bg-[#14233D] px-4 py-8 text-center text-sm text-blue-100">Logistics &amp; Warehousing Analytics Platform. A student portfolio project.</footer>
    </body></html>
  );
}
