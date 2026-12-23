"use client";
import { useMemo, useState } from "react";
import { Bars, Donut, VolumeCost } from "@/components/Charts";
import { applyFilters, compact, FILTERS, groupBy, insights, kpis, money, type Filters } from "@/lib/analytics";
import { useInventory } from "@/lib/data";

export default function Dashboard() {
  const { rows, error } = useInventory();
  const [filters, setFilters] = useState<Filters>({});
  const options = useMemo(() => FILTERS.map(([k]) => [...new Set((rows ?? []).map((r) => r[k]).filter(Boolean))].sort()), [rows]);
  // Everything below derives from this one filtered array, so nothing can go stale.
  const view = useMemo(() => {
    const d = applyFilters(rows ?? [], filters);
    return { d, k: kpis(d), status: groupBy(d, "Inventory_Status"), cat: groupBy(d, "Category"), wh: groupBy(d, "Warehouse"), abc: groupBy(d, "ABC_Classification").sort((a, b) => a.name.localeCompare(b.name)), notes: insights(d) };
  }, [rows, filters]);

  if (error) return <p role="alert" className="p-12 text-center">Data could not load: {error}. Check that the CSV is in public/data, then refresh.</p>;
  if (!rows) return <p role="status" className="animate-pulse p-24 text-center">Loading 11 MB of inventory data…</p>;
  const { d, k } = view;
  const cards = [["Total inventory value", money(k.value)], ["Total stock units", compact(k.units)], ["Total warehouses", k.warehouses], ["Total suppliers", k.suppliers], ["Average days of supply", k.days.toFixed(1)], ["Total monthly storage cost", money(k.cost)]];
  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-8">
      <h1 className="text-3xl font-bold">Analytics dashboard</h1>
      <div className="card grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {FILTERS.map(([key, label], i) => <label key={key} className="text-sm font-semibold">{label}
          <select value={filters[key] ?? ""} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 font-normal">
            <option value="">All</option>{options[i].map((o) => <option key={o}>{o}</option>)}
          </select></label>)}
        <button onClick={() => setFilters({})} className="btn self-end">Reset filters</button>
      </div>
      <p aria-live="polite" className="text-sm text-slate-500">{d.length.toLocaleString()} of {rows.length.toLocaleString()} records shown</p>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{cards.map(([l, v]) => <div key={l} className="card lift-card"><dt className="text-sm text-slate-500">{l}</dt><dd className="mt-1 text-2xl font-extrabold">{v}</dd></div>)}</dl>
      {!d.length ? <p className="card text-center">No records match these filters. Choose “Reset filters” to start again.</p> : <>
        <h2 className="pt-3 text-2xl font-bold">Inventory analysis</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Donut title="Inventory status distribution" data={view.status} />
          <Bars title="Inventory value by ABC class" data={view.abc} />
          <Bars title="Inventory value by category" data={view.cat} tall />
          <Bars title="Inventory value by warehouse" data={view.wh} tall />
        </div>
        <h2 id="warehouses" className="pt-3 text-2xl font-bold">Warehouse performance</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <Bars title="Average days of supply by warehouse" data={[...view.wh].sort((a, b) => b.days - a.days)} field="days" tall />
          <VolumeCost data={view.wh} />
        </div>
        <div className="card overflow-x-auto"><table className="w-full whitespace-nowrap text-right text-sm"><caption className="mb-2 text-left font-bold">Warehouse comparison</caption>
          <thead><tr className="border-b">{["Warehouse", "Records", "Units", "Value", "Monthly cost", "Days of supply", "Overstock"].map((h, i) => <th key={h} className={`p-2 ${i ? "" : "text-left"}`}>{h}</th>)}</tr></thead>
          <tbody>{view.wh.map((g) => <tr key={g.name} className="border-b border-slate-100 hover:bg-blue-50"><th className="p-2 text-left font-medium">{g.name}</th>{[g.count.toLocaleString(), compact(g.units), money(g.value), money(g.cost), g.days.toFixed(1), ((g.over / g.count) * 100).toFixed(1) + "%"].map((v, i) => <td key={i} className="p-2">{v}</td>)}</tr>)}</tbody>
        </table></div>
        <h2 className="pt-3 text-2xl font-bold">Insights from this selection</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{view.notes.map(([t, text]) => <article key={t} className="card"><h3 className="font-bold text-[#2463C5]">{t}</h3><p className="mt-1">{text}</p></article>)}</div>
      </>}
    </div>
  );
}
