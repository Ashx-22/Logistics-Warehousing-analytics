export interface Row {
  Warehouse: string; Warehouse_Type: string; Category: string; Supplier_Name: string;
  Inventory_Status: string; ABC_Classification: string; Current_Stock: number | null;
  Total_Value: number | null; Monthly_Storage_Cost: number | null; Cubic_Feet: number | null;
  Days_of_Supply: number | null;
}
export const REQUIRED = ["Warehouse","Warehouse_Type","Category","Supplier_Name","Inventory_Status","ABC_Classification","Current_Stock","Total_Value","Monthly_Storage_Cost","Cubic_Feet","Days_of_Supply"];
export const FILTERS = [
  ["Warehouse","Warehouse"],["Category","Category"],["Inventory_Status","Inventory status"],
  ["ABC_Classification","ABC class"],["Warehouse_Type","Warehouse type"],
] as const;
export type Filters = Partial<Record<(typeof FILTERS)[number][0], string>>;
export const applyFilters = (rows: Row[], f: Filters) =>
  rows.filter((r) => FILTERS.every(([k]) => !f[k] || r[k] === f[k]));

export interface Group { name: string; count: number; units: number; value: number; cost: number; cubic: number; days: number; over: number; }
/** Aggregates rows by a text field. Missing numbers are skipped, never filled in. */
export function groupBy(rows: Row[], key: keyof Row): Group[] {
  const m = new Map<string, Group & { daySum: number; dayN: number }>();
  for (const r of rows) {
    const name = String(r[key] ?? "Unknown");
    let g = m.get(name);
    if (!g) m.set(name, (g = { name, count: 0, units: 0, value: 0, cost: 0, cubic: 0, days: 0, over: 0, daySum: 0, dayN: 0 }));
    g.count++;
    g.units += r.Current_Stock ?? 0;
    g.value += r.Total_Value ?? 0;
    g.cost += r.Monthly_Storage_Cost ?? 0;
    g.cubic += r.Cubic_Feet ?? 0;
    if (r.Inventory_Status === "Overstock") g.over++;
    if (typeof r.Days_of_Supply === "number") { g.daySum += r.Days_of_Supply; g.dayN++; }
  }
  return [...m.values()].map((g) => ({ ...g, days: g.dayN ? g.daySum / g.dayN : 0 })).sort((a, b) => b.value - a.value);
}
export function kpis(rows: Row[]) {
  let value = 0, units = 0, cost = 0, days = 0, n = 0;
  const w = new Set<string>(), s = new Set<string>();
  for (const r of rows) {
    value += r.Total_Value ?? 0; units += r.Current_Stock ?? 0; cost += r.Monthly_Storage_Cost ?? 0;
    if (typeof r.Days_of_Supply === "number") { days += r.Days_of_Supply; n++; }
    if (r.Warehouse) w.add(r.Warehouse);
    if (r.Supplier_Name) s.add(r.Supplier_Name);
  }
  return { value, units, cost, days: n ? days / n : 0, warehouses: w.size, suppliers: s.size };
}
export const compact = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(n);
export const money = (n: number) => "$" + compact(n);
const pct = (a: number, b: number) => (b ? ((a / b) * 100).toFixed(1) : "0") + "%";

export function insights(rows: Row[]): [string, string][] {
  if (!rows.length) return [];
  const k = kpis(rows), n = rows.length;
  const status = groupBy(rows, "Inventory_Status").sort((a, b) => b.count - a.count);
  const cats = groupBy(rows, "Category"), wh = groupBy(rows, "Warehouse"), abc = groupBy(rows, "ABC_Classification");
  const costly = [...wh].sort((a, b) => b.cost - a.cost)[0];
  const low = rows.filter((r) => r.Inventory_Status === "Low Stock" || r.Inventory_Status === "Out of Stock").length;
  return [
    ["Dominant status", `${status[0].name} covers ${pct(status[0].count, n)} of ${n.toLocaleString()} records.`],
    ["Highest-value categories", cats.slice(0, 3).map((c) => `${c.name} (${money(c.value)})`).join(", ") + "."],
    ["Value concentration", wh.length > 1 ? `The top ${Math.min(3, wh.length)} of ${wh.length} warehouses hold ${pct(wh.slice(0, 3).reduce((s, g) => s + g.value, 0), k.value)} of inventory value. ${wh[0].name} leads.` : `Only ${wh[0].name} is in this selection.`],
    ["ABC mix", [...abc].sort((a, b) => a.name.localeCompare(b.name)).map((g) => `${g.name}: ${pct(g.count, n)} of records, ${pct(g.value, k.value)} of value`).join(". ") + "."],
    ["Storage cost", `${costly.name} has the highest monthly cost, ${money(costly.cost)} (${pct(costly.cost, k.cost)} of the selection).`],
    ["Stock risk", `${low.toLocaleString()} records (${pct(low, n)}) are low or out of stock. ${status.find((s) => s.name === "Overstock")?.count.toLocaleString() ?? 0} are overstocked.`],
  ];
}
