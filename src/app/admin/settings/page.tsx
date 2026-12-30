"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

export default function SettingsPage() {
  const [values, setValues] = useState({ siteName: "Rock of Hope (ROHO)", tagline: "Preserving heritage. Empowering people. Building hope.", email: "", phone: "", address: "", facebook: "", instagram: "", linkedin: "", privacy: "" });
  useEffect(() => {
    fetch("/api/cms/settings").then((r) => r.json()).then((rows: Array<{ key: string; value: unknown }>) => {
      const next = { ...values };
      rows.forEach((row) => { if (row.key in next) (next as Record<string, unknown>)[row.key] = String(row.value); });
      setValues(next);
    });
  }, []);
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await fetch("/api/cms/settings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
  }
  const set = (key: keyof typeof values, value: string) => setValues((current) => ({ ...current, [key]: value }));
  return (
    <main className="p-5 lg:p-8">
      <div><p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Configuration</p><h1 className="mt-2 text-3xl font-black text-[#18372b]">Site settings</h1></div>
      <form onSubmit={save} className="mt-7 max-w-[900px] rounded-[8px] border border-[#0b5d3b]/10 bg-white p-6">
        <h2 className="font-black text-[#18372b]">Organisation identity</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {([["siteName","Organisation name"],["tagline","Website tagline"],["email","Official email"],["phone","Official telephone"],["address","Registered address"]] as const).map(([key,label]) => (
            <label key={key} className={`text-xs font-bold text-[#18372b] ${key === "address" ? "sm:col-span-2" : ""}`}>{label}<input value={values[key]} onChange={(e) => set(key,e.target.value)} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
          ))}
        </div>
        <h2 className="mt-8 font-black text-[#18372b]">Social profiles</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {([["facebook","Facebook"],["instagram","Instagram"],["linkedin","LinkedIn"]] as const).map(([key,label]) => <label key={key} className="text-xs font-bold text-[#18372b]">{label}<input value={values[key]} onChange={(e)=>set(key,e.target.value)} placeholder="https://" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>)}
        </div>
        <div className="mt-8 flex justify-end"><button className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Save size={16} /> Save settings</button></div>
      </form>
    </main>
  );
}
