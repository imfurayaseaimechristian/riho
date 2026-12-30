"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Plus, Save, Search, Trash2 } from "lucide-react";

type Block = { id?: string; page: string; section: string; label: string; key: string; value: string; type: string; link?: string; image?: string; visible: boolean; order: number };

const publicPages = [
  ["home", "Home"],
  ["about", "About Us"],
  ["programmes", "Our Programmes"],
  ["impact", "Our Impact"],
  ["get-involved", "Get Involved"],
  ["news", "News & Stories"],
  ["contact", "Contact"],
  ["privacy", "Privacy Notice"],
  ["header", "Header & Navigation"],
  ["footer", "Footer"],
];

export default function WebsiteContentAdmin() {
  const [page, setPage] = useState("home");
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [editing, setEditing] = useState<Block | null>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  async function load(selected = page) {
    setLoading(true);
    setBlocks(await fetch(`/api/cms/content?page=${selected}`).then((r) => r.json()));
    setLoading(false);
  }
  useEffect(() => { load(page); }, [page]);

  function create() {
    setEditing({ page, section: "General", label: "", key: "", value: "", type: "text", link: "", image: "", visible: true, order: blocks.length + 1 });
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    const form = new FormData(event.currentTarget);
    const block = {
      ...editing,
      section: String(form.get("section")),
      label: String(form.get("label")),
      key: editing.key || String(form.get("label")).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      value: String(form.get("value")),
      type: String(form.get("type")),
      link: String(form.get("link") || ""),
      image: String(form.get("image") || ""),
      visible: form.get("visible") === "on",
      order: Number(form.get("order")),
    };
    await fetch("/api/cms/content", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(block) });
    setEditing(null);
    await load();
  }

  async function remove(block: Block) {
    if (!window.confirm(`Hide "${block.label}" from the website?`)) return;
    if (block.id) {
      await fetch(`/api/cms/content?id=${block.id}`, { method: "DELETE" });
    } else {
      await fetch(`/api/cms/content?page=${block.page}&key=${encodeURIComponent(block.key)}`, { method: "DELETE" });
    }
    await load();
  }

  return (
    <main className="p-5 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Website CMS</p><h1 className="mt-2 text-3xl font-black text-[#18372b]">Website content</h1></div>
        <button onClick={create} className="flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Plus size={17} /> Add content</button>
      </div>

      <div className="mt-7 overflow-x-auto border-b border-[#0b5d3b]/10">
        <div className="flex min-w-max gap-1">
          {publicPages.map(([slug, label]) => (
            <button key={slug} onClick={() => setPage(slug)} className={`rounded-t-[6px] px-4 py-3 text-xs font-bold ${page === slug ? "bg-white text-[#0b5d3b] shadow-sm" : "text-[#718078] hover:text-[#18372b]"}`}>{label}</button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex h-12 items-center rounded-t-[8px] border border-b-0 border-[#0b5d3b]/10 bg-white px-4">
        <Search size={16} className="text-[#718078]" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search this page" className="h-full flex-1 px-3 text-sm outline-none" />
        <span className="text-xs font-bold text-[#718078]">{blocks.filter((block) => `${block.label} ${block.section} ${block.value}`.toLowerCase().includes(query.toLowerCase())).length} items</span>
      </div>
      <div className="overflow-hidden rounded-b-[8px] border border-[#0b5d3b]/10 bg-white">
        {loading && <div className="p-10 text-center text-sm text-[#718078]">Loading page content...</div>}
        {!loading && blocks.length === 0 && <div className="p-10 text-center"><p className="text-sm font-bold text-[#18372b]">This page has no CMS entries yet</p><button onClick={create} className="mt-4 text-sm font-black text-[#0b5d3b]">Add the first content block</button></div>}
        {blocks
          .filter((block) => `${block.label} ${block.section} ${block.value}`.toLowerCase().includes(query.toLowerCase()))
          .map((block) => (
            <article key={block.id ?? block.key} className="grid gap-4 border-b border-[#0b5d3b]/8 p-4 last:border-0 md:grid-cols-[112px_1fr_100px_auto] md:items-center">
              <div className="h-20 overflow-hidden rounded-[5px] bg-[#f8f6ee]">
                {block.image ? <img src={block.image} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-xs font-black uppercase tracking-[.12em] text-[#b0a78d]">{block.type}</div>}
              </div>
              <button onClick={() => setEditing(block)} className="min-w-0 text-left">
                <div className="flex items-center gap-2"><span className="text-[10px] font-black uppercase tracking-[.12em] text-[#8b5e3c]">{block.section}</span></div>
                <p className="mt-1 text-sm font-black text-[#18372b]">{block.label}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#718078]">{block.value || block.link || "No value"}</p>
              </button>
              <button onClick={async () => { const next = { ...block, visible: !block.visible }; await fetch("/api/cms/content", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) }); await load(); }} className={`flex h-9 items-center justify-center gap-1.5 rounded-[5px] px-2 text-[10px] font-black uppercase ${block.visible ? "bg-[#edf6ef] text-[#0b5d3b]" : "bg-[#f4f3ed] text-[#718078]"}`}>
                {block.visible ? <Eye size={13} /> : <EyeOff size={13} />} {block.visible ? "Visible" : "Hidden"}
              </button>
              <button onClick={() => remove(block)} aria-label={`Hide ${block.label}`} className="grid h-9 w-9 place-items-center justify-self-end rounded-[5px] border border-[#0b5d3b]/10 text-[#718078] hover:border-red-200 hover:text-red-600"><Trash2 size={15} /></button>
            </article>
          ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#063d28]/45 p-4">
          <form onSubmit={save} className="max-h-[92vh] w-full max-w-[720px] overflow-y-auto rounded-[8px] bg-white p-6">
            <div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[.14em] text-[#8b5e3c]">{editing.page}</p><h2 className="mt-1 text-xl font-black text-[#18372b]">{editing.label || "New content block"}</h2></div><button type="button" onClick={() => setEditing(null)} className="text-sm font-bold text-[#718078]">Close</button></div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-[#18372b]">Content label<input required name="label" defaultValue={editing.label} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Section<input name="section" defaultValue={editing.section} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Content type<select name="type" defaultValue={editing.type} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm"><option value="text">Text</option><option value="heading">Heading</option><option value="eyebrow">Eyebrow</option><option value="paragraph">Paragraph</option><option value="button">Button</option><option value="image">Image</option><option value="link">Link</option></select></label>
              <label className="text-xs font-bold text-[#18372b]">Display order<input type="number" name="order" defaultValue={editing.order} className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b] sm:col-span-2">Text / heading / alt text<textarea name="value" rows={5} defaultValue={editing.value} className="mt-2 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 py-2 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Image path<input name="image" defaultValue={editing.image ?? ""} placeholder="/images/file.jpg or /uploads/file.jpg" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Link / destination<input name="link" defaultValue={editing.link ?? ""} placeholder="/programmes" className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="flex items-center gap-3 text-sm font-bold text-[#18372b] sm:col-span-2"><input type="checkbox" name="visible" defaultChecked={editing.visible} /> Show this content on the website</label>
            </div>
            <div className="mt-6 flex justify-end"><button className="flex h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Save size={16} /> Save content</button></div>
          </form>
        </div>
      )}
    </main>
  );
}
