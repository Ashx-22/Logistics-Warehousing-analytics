import Link from "next/link";
import { Boxes, ChartPie, ClipboardList, DollarSign, Filter, Gauge, Lightbulb, Warehouse } from "lucide-react";
import Scene from "@/components/Scene";
import Stats from "@/components/Stats";

const caps = [[Boxes,"Inventory distribution","See how stock and value spread across categories."],[Warehouse,"Warehouse performance","Compare days of supply, value and cost by site."],[ClipboardList,"Stock availability","Spot low, reserved and overstocked inventory."],[DollarSign,"Storage costs","Relate storage volume to monthly spend."]] as const;
const sols = [[ChartPie,"ABC analysis","Check how value splits across A, B and C classes."],[Filter,"Five-way filtering","Narrow by warehouse, category, status, class and type."],[Lightbulb,"Calculated insights","Plain-language findings that update with your filters."]] as const;
const why = [["Every number is traceable","Figures are calculated from the CSV in your browser."],["No backend to manage","A static site that deploys to Vercel as it is."],["Works on any screen","Layouts and charts resize for phones and desktops."]];
const faqs = [["Where does the data come from?","A cleaned logistics CSV stored in public/data."],["Is this live warehouse data?","No. It is a fixed dataset, not a live feed."],["Can I use another CSV?","Yes, if it has the same column names."],["Is my data uploaded anywhere?","No. Processing happens in your browser."]];
const Section = ({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) => <section id={id} className="mx-auto max-w-7xl px-4 py-14"><h2 className="mb-7 text-3xl font-bold">{title}</h2>{children}</section>;
const Cards = ({ items }: { items: typeof caps | typeof sols }) => <div className="grid gap-4 sm:grid-cols-2 lg:flex">{items.map(([Icon, t, d]) => <article key={t} className="card lift-card flex-1"><Icon className="mb-3 text-[#2463C5]" /><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-slate-500">{d}</p></article>)}</div>;

export default function Home() {
  return (<>
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-[2fr_3fr]">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Smarter Warehousing. Better Logistics. Data-Driven Decisions.</h1>
        <p className="my-6 text-lg text-slate-500">Transform warehouse operations into actionable insights with intelligent inventory analytics, performance monitoring and interactive visualisation.</p>
        <Link href="/dashboard" className="btn">Explore the dashboard</Link>
        <a href="#capabilities" className="ml-5 font-semibold">See capabilities</a>
      </div>
      <div className="min-w-0 overflow-hidden rounded-3xl"><Scene /></div>
    </section>
    <div className="bg-white"><Stats /></div>
    <Section id="capabilities" title="Logistics capabilities"><Cards items={caps} /></Section>
    <div className="bg-[#DCEBFF]"><Section id="solutions" title="Analytics solutions"><Cards items={sols} /></Section></div>
    <Section title="Know how each warehouse is doing"><div className="card flex flex-wrap items-center gap-5"><Gauge size={48} className="text-[#2463C5]" /><p className="min-w-60 flex-1">The dashboard puts value, units, storage cost, days of supply and overstock share for every warehouse side by side.</p><Link href="/dashboard#warehouses" className="btn">Compare warehouses</Link></div></Section>
    <Section id="why" title="Why choose this platform"><div className="grid gap-6 md:grid-cols-3">{why.map(([t, d]) => <div key={t} className="border-l-4 border-[#2463C5] pl-4"><h3 className="font-bold">{t}</h3><p className="text-slate-500">{d}</p></div>)}</div></Section>
    <Section title="Feature highlights"><ul className="grid list-disc gap-3 pl-5 md:grid-cols-2"><li>Six KPI cards that follow your filters</li><li>Status, category, warehouse and ABC charts</li><li>Volume versus storage cost by warehouse</li><li>One-click filter reset</li></ul></Section>
    <div className="bg-[#2463C5] px-4 py-14 text-center text-white"><h2 className="mb-5 text-3xl font-bold">Start with the full inventory picture</h2><Link href="/dashboard" className="btn !bg-white !text-[#14233D]">Open dashboard</Link></div>
    <Section id="faq" title="Frequently asked questions">{faqs.map(([q, a]) => <details key={q} className="card mb-2"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-slate-500">{a}</p></details>)}</Section>
  </>);
}
