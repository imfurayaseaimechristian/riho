"use client";

import { useEffect, useState } from "react";
import { Mail, Search } from "lucide-react";

type Enquiry = { id: string; name: string; email: string; organisation?: string; reason: string; message: string; status: string; createdAt: string };

export default function EnquiriesPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [active, setActive] = useState<Enquiry | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  async function load() { setItems(await fetch("/api/enquiries").then((r) => r.json())); }
  useEffect(() => { load(); }, []);
  async function updateStatus(status: string) {
    if (!active) return;
    await fetch("/api/enquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: active.id, status }) });
    setActive({ ...active, status }); await load();
  }
  return (
    <main className="p-5 lg:p-8">
      <div><p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Inbox</p><h1 className="mt-2 text-3xl font-black text-[#18372b]">Enquiries</h1></div>
      <div className="mt-7 overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
        <div className="flex h-14 items-center border-b border-[#0b5d3b]/10 px-4"><Search size={16} className="text-[#718078]" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search enquiries" className="h-full flex-1 px-3 text-sm outline-none" /><select value={sort} onChange={(e)=>setSort(e.target.value)} aria-label="Sort enquiries" className="h-9 rounded-[5px] border border-[#0b5d3b]/15 px-2 text-xs font-bold"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A-Z</option></select></div>
        {items.length === 0 && <div className="p-10 text-center"><Mail className="mx-auto text-[#b7b7b0]" /><p className="mt-3 text-sm font-bold text-[#18372b]">No enquiries yet</p></div>}
        {items
          .filter((item) => `${item.name} ${item.email} ${item.reason}`.toLowerCase().includes(query.toLowerCase()))
          .sort((a,b) => {
            if (sort === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            if (sort === "name") return a.name.localeCompare(b.name);
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          })
          .map((item) => (
          <button key={item.id} onClick={() => setActive(item)} className="grid w-full grid-cols-[1fr_auto] items-center border-b border-[#0b5d3b]/8 px-5 py-4 text-left last:border-0 hover:bg-[#faf9f4]">
            <div><p className="text-sm font-bold text-[#18372b]">{item.name}</p><p className="mt-1 text-xs text-[#718078]">{item.reason} · {item.email} · {new Date(item.createdAt).toLocaleDateString()}</p></div>
            <span className="rounded-[5px] bg-[#f8f6ee] px-3 py-1.5 text-xs font-bold capitalize text-[#5c7067]">{item.status}</span>
          </button>
        ))}
      </div>
      {active && <div className="fixed inset-0 z-50 grid place-items-center bg-[#063d28]/45 p-4"><section className="w-full max-w-[620px] rounded-[8px] bg-white p-6">
        <div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#8b5e3c]">{active.reason}</p><h2 className="mt-1 text-xl font-black text-[#18372b]">{active.name}</h2></div><button onClick={()=>setActive(null)} className="text-sm font-bold text-[#718078]">Close</button></div>
        <div className="mt-5 rounded-[6px] bg-[#f8f6ee] p-4 text-sm leading-7 text-[#345244]">{active.message}</div>
        <div className="mt-5 grid gap-2 text-sm"><p><strong>Email:</strong> {active.email}</p>{active.organisation && <p><strong>Organisation:</strong> {active.organisation}</p>}</div>
        <div className="mt-6 flex flex-wrap gap-2"><button onClick={()=>updateStatus("in-progress")} className="h-10 rounded-[6px] border border-[#0b5d3b]/20 px-4 text-xs font-bold">Mark in progress</button><button onClick={()=>updateStatus("resolved")} className="h-10 rounded-[6px] bg-[#0b5d3b] px-4 text-xs font-black text-white">Resolve</button></div>
      </section></div>}
    </main>
  );
}
