"use client";

import { useEffect, useState } from "react";
import { Plus, Save } from "lucide-react";

type RecordItem = { id: string; title: string; value: string; period?: string; verification?: string; published: boolean };

export default function ImpactAdminPage() {
  const [items, setItems] = useState<RecordItem[]>([]);
  const [open, setOpen] = useState(false);
  async function load() { setItems(await fetch("/api/cms/impact").then((r) => r.json())); }
  useEffect(() => { load(); }, []);
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await fetch("/api/cms/impact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: form.get("title"), value: form.get("value"), period: form.get("period"), verification: form.get("verification"), published: form.get("published") === "on" }) });
    setOpen(false); await load();
  }
  return (
    <main className="p-5 lg:p-8">
      <div className="flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Reporting</p><h1 className="mt-2 text-3xl font-black text-[#18372b]">Impact records</h1></div><button onClick={()=>setOpen(true)} className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Plus size={17} /> Add record</button></div>
      <div className="mt-7 rounded-[6px] border border-[#d4af37]/50 bg-[#fffdf5] p-5 text-sm leading-7 text-[#5c7067]">Do not publish impact figures until their source records, period and approval status have been verified.</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => <article key={item.id} className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5"><div className="flex items-start justify-between"><p className="text-xs font-black uppercase tracking-[.12em] text-[#8b5e3c]">{item.period || "Period pending"}</p><span className={`h-2 w-2 rounded-full ${item.published ? "bg-[#6baf6b]" : "bg-[#d4af37]"}`} /></div><p className="mt-5 text-3xl font-black text-[#0b5d3b]">{item.value}</p><h2 className="mt-2 font-bold text-[#18372b]">{item.title}</h2></article>)}
      </div>
      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-[#063d28]/45 p-4"><form onSubmit={save} className="w-full max-w-[620px] rounded-[8px] bg-white p-6"><div className="flex items-center justify-between"><h2 className="text-xl font-black text-[#18372b]">Verified impact record</h2><button type="button" onClick={()=>setOpen(false)} className="text-sm font-bold text-[#718078]">Close</button></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold sm:col-span-2">Measure title<input required name="title" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label><label className="text-xs font-bold">Verified value<input required name="value" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label><label className="text-xs font-bold">Reporting period<input name="period" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label><label className="text-xs font-bold sm:col-span-2">Verification source<textarea name="verification" rows={3} className="mt-2 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 py-2" /></label><label className="flex items-center gap-3 text-sm font-bold sm:col-span-2"><input type="checkbox" name="published" /> Approved for public display</label></div><div className="mt-6 flex justify-end"><button className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Save size={16} /> Save record</button></div></form></div>}
    </main>
  );
}
