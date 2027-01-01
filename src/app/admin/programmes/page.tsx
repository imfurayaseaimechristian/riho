"use client";

import { useEffect, useState } from "react";
import { Plus, Save } from "lucide-react";

type Programme = { id?: string; title: string; slug: string; summary: string; description: string; image?: string; order: number; published: boolean };

export default function ProgrammesAdmin() {
  const [items, setItems] = useState<Programme[]>([]);
  const [active, setActive] = useState<Programme | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    const response = await fetch("/api/cms/programmes");
    if (!response.ok) throw new Error("Unable to load programmes.");
    setItems(await response.json() as Programme[]);
  }

  useEffect(() => {
    let cancelled = false;
    async function initialLoad() {
      try {
        const response = await fetch("/api/cms/programmes");
        if (!response.ok) throw new Error("Unable to load programmes.");
        const result = await response.json() as Programme[];
        if (!cancelled) setItems(result);
      } catch (reason) {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Unable to load programmes.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void initialLoad();
    return () => { cancelled = true; };
  }, []);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!active) return;
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title"));
    const item = { ...active, title, slug: active.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), summary: String(form.get("summary")), description: String(form.get("description")), image: String(form.get("image")), order: Number(form.get("order")), published: form.get("published") === "on" };
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/cms/programmes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) });
      if (!response.ok) throw new Error("Unable to save programme.");
      await load();
      setActive(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save programme.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <main className="p-5 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Programme library</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Programmes</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718078]">
            Manage the focus areas shown in the public programme explorer. Edit their descriptions and images, change display order, or unpublish a programme.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#5c7067]">
            {items.filter((item) => item.published).length} published
          </span>
          <button onClick={() => setActive({ title: "", slug: "", summary: "", description: "", image: "", order: items.length + 1, published: true })} className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Plus size={17} /> Add programme</button>
        </div>
      </div>
      {error && <p role="alert" className="mt-5 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      {loading ? <p className="mt-7 rounded-[8px] border border-[#0b5d3b]/10 bg-white p-8 text-center text-sm text-[#718078]">Loading programmes...</p> : null}
      {!loading && items.length === 0 ? <p className="mt-7 rounded-[8px] border border-[#0b5d3b]/10 bg-white p-8 text-center text-sm text-[#718078]">No programmes yet. Add one to feature it in the public programme explorer.</p> : null}
      <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <button key={item.id ?? item.slug} onClick={() => setActive(item)} className="text-left">
            {item.image && <img src={item.image} alt="" className="h-40 w-full rounded-t-[8px] object-cover" />}
            <div className="rounded-b-[8px] border border-t-0 border-[#0b5d3b]/10 bg-white p-5">
              <div className="flex items-center justify-between"><p className="text-xs font-black uppercase tracking-[.12em] text-[#8b5e3c]">Programme {item.order}</p><span className={`h-2 w-2 rounded-full ${item.published ? "bg-[#6baf6b]" : "bg-[#b7b7b0]"}`} /></div>
              <h2 className="mt-3 font-black text-[#18372b]">{item.title}</h2><p className="mt-2 line-clamp-2 text-sm leading-6 text-[#718078]">{item.summary}</p>
            </div>
          </button>
        ))}
      </div>
      {active && <div className="fixed inset-0 z-50 grid place-items-center bg-[#063d28]/45 p-4"><form onSubmit={save} className="max-h-[92vh] w-full max-w-[720px] overflow-y-auto rounded-[8px] bg-white p-6">
        <div className="flex items-center justify-between"><h2 className="text-xl font-black text-[#18372b]">{active.title || "Programme editor"}</h2><button type="button" onClick={() => setActive(null)} className="text-sm font-bold text-[#718078]">Close</button></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold sm:col-span-2">Title<input required name="title" defaultValue={active.title} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label>
          <label className="text-xs font-bold">Display order<input type="number" name="order" defaultValue={active.order} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label>
          <label className="text-xs font-bold">Featured image<input name="image" defaultValue={active.image ?? ""} placeholder="/images/file.jpg" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label>
          <label className="text-xs font-bold sm:col-span-2">Summary<input name="summary" defaultValue={active.summary} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3" /></label>
          <label className="text-xs font-bold sm:col-span-2">Description<textarea name="description" rows={7} defaultValue={active.description} className="mt-2 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 py-2" /></label>
          <label className="flex items-center gap-3 text-sm font-bold sm:col-span-2"><input type="checkbox" name="published" defaultChecked={active.published} /> Published</label>
        </div>
        <div className="mt-6 flex justify-end"><button disabled={saving} className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white disabled:opacity-60"><Save size={16} /> {saving ? "Saving..." : "Save programme"}</button></div>
      </form></div>}
    </main>
  );
}
