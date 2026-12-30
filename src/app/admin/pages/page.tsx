"use client";

import { useEffect, useState } from "react";
import { Plus, Save, Search } from "lucide-react";

type Page = { id?: string; slug: string; title: string; eyebrow?: string; subtitle?: string; content: Record<string, unknown>; status: string; updatedAt?: string };

export default function PagesAdmin() {
  const [pages, setPages] = useState<Page[]>([]);
  const [active, setActive] = useState<Page | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");

  async function load() {
    setPages(await fetch("/api/cms/pages").then((r) => r.json()));
  }
  useEffect(() => { load(); }, []);

  function create() {
    setActive({ slug: "", title: "", eyebrow: "", subtitle: "", content: {}, status: "draft" });
  }
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!active) return;
    const form = new FormData(event.currentTarget);
    const page = {
      ...active,
      title: String(form.get("title")),
      eyebrow: String(form.get("eyebrow")),
      subtitle: String(form.get("subtitle")),
      status: String(form.get("status")),
      slug: active.slug || String(form.get("title")).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    };
    await fetch("/api/cms/pages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(page) });
    await load();
    setActive(null);
  }

  return (
    <main className="p-5 lg:p-8">
      <div className="flex items-end justify-between gap-4">
        <div><p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Site structure</p><h1 className="mt-2 text-3xl font-black text-[#18372b]">Pages</h1></div>
        <button onClick={create} className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Plus size={17} /> New page</button>
      </div>
      <div className="mt-7 overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
        <div className="flex h-14 items-center border-b border-[#0b5d3b]/10 px-4"><Search size={16} className="text-[#718078]" /><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search pages" className="h-full flex-1 px-3 text-sm outline-none" /><select value={sort} onChange={(e)=>setSort(e.target.value)} aria-label="Sort pages" className="h-9 rounded-[5px] border border-[#0b5d3b]/15 px-2 text-xs font-bold"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="title">Title A-Z</option></select></div>
        {pages.length === 0 && <div className="p-8 text-center text-sm text-[#718078]">No custom pages yet. Create a page or add content through the editor.</div>}
        {pages
          .filter((page) => `${page.title} ${page.slug}`.toLowerCase().includes(query.toLowerCase()))
          .sort((a,b) => {
            if (sort === "title") return a.title.localeCompare(b.title);
            if (sort === "oldest") return new Date(a.updatedAt ?? 0).getTime() - new Date(b.updatedAt ?? 0).getTime();
            return new Date(b.updatedAt ?? 0).getTime() - new Date(a.updatedAt ?? 0).getTime();
          })
          .map((page) => (
          <button key={page.id ?? page.slug} onClick={() => setActive(page)} className="grid w-full grid-cols-[1fr_auto] items-center border-b border-[#0b5d3b]/8 px-5 py-4 text-left last:border-0 hover:bg-[#faf9f4]">
            <div><p className="text-sm font-bold text-[#18372b]">{page.title}</p><p className="mt-1 text-xs text-[#718078]">/{page.slug}</p></div>
            <span className="rounded-[5px] bg-[#f8f6ee] px-3 py-1.5 text-xs font-bold capitalize text-[#5c7067]">{page.status}</span>
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#063d28]/45 p-4">
          <form onSubmit={save} className="max-h-[92vh] w-full max-w-[720px] overflow-y-auto rounded-[8px] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#8b5e3c]">Page editor</p><h2 className="mt-1 text-xl font-black text-[#18372b]">{active.title || "Untitled page"}</h2></div><button type="button" onClick={() => setActive(null)} className="text-sm font-bold text-[#718078]">Close</button></div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-[#18372b] sm:col-span-2">Page title<input required name="title" defaultValue={active.title} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Eyebrow<input name="eyebrow" defaultValue={active.eyebrow ?? ""} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Status<select name="status" defaultValue={active.status} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm"><option value="draft">Draft</option><option value="review">In review</option><option value="published">Published</option></select></label>
              <label className="text-xs font-bold text-[#18372b] sm:col-span-2">Subtitle<textarea name="subtitle" rows={4} defaultValue={active.subtitle ?? ""} className="mt-2 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 py-2 text-sm" /></label>
            </div>
            <div className="mt-6 flex justify-end"><button className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Save size={16} /> Save page</button></div>
          </form>
        </div>
      )}
    </main>
  );
}
