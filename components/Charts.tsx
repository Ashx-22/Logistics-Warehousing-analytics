"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import { compact, money, type Group } from "@/lib/analytics";

const COLORS = ["#2463C5", "#14233D", "#6ea0ea", "#f0a33c", "#94a3b8"];
export const ChartCard = ({ title, height = 300, children }: { title: string; height?: number; children: React.ReactElement }) => (
  <figure className="card min-w-0"><figcaption className="mb-3 font-bold">{title}</figcaption><div style={{ height }}><ResponsiveContainer>{children}</ResponsiveContainer></div></figure>
);
export function Donut({ title, data }: { title: string; data: Group[] }) {
  return <ChartCard title={title}><PieChart><Pie data={data} dataKey="count" nameKey="name" innerRadius="50%" outerRadius="80%">{data.map((d, i) => <Cell key={d.name} fill={COLORS[i % 5]} />)}</Pie><Tooltip formatter={(v) => Number(v).toLocaleString() + " records"} /><Legend /></PieChart></ChartCard>;
}
export function Bars({ title, data, field = "value", tall }: { title: string; data: Group[]; field?: "value" | "days"; tall?: boolean }) {
  const fmt = field === "value" ? money : (n: number) => n.toFixed(1) + " days";
  return <ChartCard title={title} height={tall ? Math.max(260, data.length * 26) : 300}>
    <BarChart data={data} layout="vertical" margin={{ left: 0, right: 20 }}><CartesianGrid horizontal={false} stroke="#e2e8f0" />
      <XAxis type="number" tickFormatter={compact} fontSize={12} /><YAxis type="category" dataKey="name" width={110} interval={0} fontSize={11} />
      <Tooltip formatter={(v) => fmt(Number(v))} /><Bar dataKey={field} name={field === "value" ? "Inventory value" : "Average days of supply"} fill="#2463C5" radius={[0, 4, 4, 0]} />
    </BarChart></ChartCard>;
}
export function VolumeCost({ data }: { data: Group[] }) {
  return <ChartCard title="Storage volume vs monthly storage cost (one point per warehouse)">
    <ScatterChart margin={{ bottom: 5, left: 10 }}><CartesianGrid stroke="#e2e8f0" />
      <XAxis type="number" dataKey="cubic" name="Cubic feet" tickFormatter={compact} domain={[0, "auto"]} fontSize={12} />
      <YAxis type="number" dataKey="cost" name="Monthly cost" tickFormatter={money} domain={[0, "auto"]} fontSize={12} />
      <Tooltip content={({ payload }) => { const g = payload?.[0]?.payload as Group | undefined; return g ? <div className="card text-sm"><b>{g.name}</b><br />{compact(g.cubic)} cu ft<br />{money(g.cost)} per month</div> : null; }} />
      <Scatter data={data} fill="#2463C5" /></ScatterChart></ChartCard>;
}
