"use client";
import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { kpis } from "@/lib/analytics";
import { useInventory } from "@/lib/data";

function Count({ to }: { to: number }) {
  const [v, set] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    const a = animate(0, to, { duration: still ? 0 : 1.4, onUpdate: (x) => set(Math.round(x)) });
    return () => a.stop();
  }, [to, still]);
  return <>{v.toLocaleString("en-US")}</>;
}
export default function Stats() {
  const { rows, error } = useInventory();
  if (error) return <p role="alert" className="py-8 text-center">Data could not load: {error}</p>;
  const k = rows && kpis(rows);
  const items: [string, number | undefined][] = [["Inventory records", rows?.length], ["Warehouses", k?.warehouses], ["Suppliers", k?.suppliers], ["Stock units", k?.units]];
  return (
    <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 text-center md:grid-cols-4">
      {items.map(([label, n]) => <div key={label}><dd className="text-2xl font-extrabold text-[#2463C5] md:text-3xl">{n === undefined ? "…" : <Count to={n} />}</dd><dt className="text-sm text-slate-500">{label}</dt></div>)}
    </dl>
  );
}
