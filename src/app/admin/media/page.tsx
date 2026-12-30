"use client";

import { useEffect, useState } from "react";
import { Copy, ImageIcon, Trash2, Upload } from "lucide-react";

type Asset = { id: string; name: string; url: string; alt?: string; type: string; size: number };

export default function MediaAdmin() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [alt, setAlt] = useState("");
  const [uploading, setUploading] = useState(false);
  async function load() { setAssets(await fetch("/api/cms/media").then((r) => r.json())); }
  useEffect(() => { load(); }, []);
  async function add() {
    if (!url || !name) return;
    await fetch("/api/cms/media", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, url, alt: name, type: "image" }) });
    setUrl(""); setName(""); await load();
  }
  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    form.append("alt", alt || file.name);
    const response = await fetch("/api/cms/media/upload", { method: "POST", body: form });
    if (response.ok) await load();
    setUploading(false);
    event.target.value = "";
  }
  async function remove(asset: Asset) {
    if (!window.confirm(`Remove "${asset.name}" from the media library?`)) return;
    await fetch(`/api/cms/media/${asset.id}`, { method: "DELETE" });
    await load();
  }
  return (
    <main className="p-5 lg:p-8">
      <div><p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Assets</p><h1 className="mt-2 text-3xl font-black text-[#18372b]">Media library</h1></div>
      <div className="mt-7 grid gap-3 rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5 md:grid-cols-[1fr_1fr_auto]">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Descriptive file name" className="h-11 rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="/images/filename.jpg or https://..." className="h-11 rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm" />
        <button onClick={add} className="flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white"><Upload size={16} /> Add asset</button>
      </div>
      <label className="mt-4 flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-[8px] border border-dashed border-[#0b5d3b]/30 bg-[#f8f6ee] px-5 text-center">
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml" className="hidden" onChange={upload} />
        <Upload size={22} className="text-[#0b5d3b]" />
        <span className="mt-3 text-sm font-black text-[#18372b]">{uploading ? "Uploading..." : "Upload a real image"}</span>
        <span className="mt-1 text-xs text-[#718078]">JPEG, PNG, WebP, GIF or SVG</span>
      </label>
      <input value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="Default alternative text for uploaded images" className="mt-3 h-11 w-full max-w-[620px] rounded-[6px] border border-[#0b5d3b]/20 bg-white px-3 text-sm" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {assets.map((asset) => (
          <article key={asset.id} className="overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
            {asset.url.startsWith("http") || asset.url.startsWith("/") ? <img src={asset.url} alt={asset.alt ?? ""} className="h-44 w-full object-cover" /> : <div className="grid h-44 place-items-center bg-[#f8f6ee]"><ImageIcon /></div>}
            <div className="p-4"><p className="truncate text-sm font-bold text-[#18372b]">{asset.name}</p><div className="mt-3 flex items-center justify-between"><button onClick={() => navigator.clipboard.writeText(asset.url)} className="flex items-center gap-2 text-xs font-bold text-[#0b5d3b]"><Copy size={13} /> Copy path</button><button onClick={() => remove(asset)} aria-label={`Remove ${asset.name}`} className="text-[#718078] hover:text-red-600"><Trash2 size={14} /></button></div></div>
          </article>
        ))}
      </div>
    </main>
  );
}
