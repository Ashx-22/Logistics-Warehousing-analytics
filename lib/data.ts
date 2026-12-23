"use client";
import Papa from "papaparse";
import { useEffect, useState } from "react";
import type { Row } from "./analytics";
import { REQUIRED } from "./analytics";

let cache: Promise<Row[]> | null = null;
function load() {
  return (cache ??= new Promise<Row[]>((resolve, reject) => {
    Papa.parse<Row>("/data/Logistics_Warehousing_Cleaned.csv", {
      download: true, header: true, skipEmptyLines: true, dynamicTyping: true,
      complete: (r) => {
        const missing = REQUIRED.filter((f) => !r.meta.fields?.includes(f));
        if (missing.length) reject(new Error("CSV is missing columns: " + missing.join(", ")));
        else resolve(r.data);
      },
      error: (e) => reject(e),
    });
  }).catch((e) => { cache = null; throw e; }));
}
export function useInventory() {
  const [state, set] = useState<{ rows: Row[] | null; error: string }>({ rows: null, error: "" });
  useEffect(() => {
    load().then((rows) => set({ rows, error: "" }), (e: Error) => set({ rows: null, error: e.message }));
  }, []);
  return state;
}
