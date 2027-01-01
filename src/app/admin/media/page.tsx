"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { Copy, Film, ImageIcon, Search, Trash2, Upload } from "lucide-react";

type Asset = {
  id: string;
  name: string;
  url: string;
  alt: string;
  type: string;
  size: number;
  source: "website" | "upload" | "external";
  usedBy: string[];
  extension: string;
};

type MediaFilter = "all" | "image" | "video";

async function responseError(response: Response, fallback: string) {
  const body = await response.json().catch(() => null);
  return typeof body?.error === "string" ? body.error : fallback;
}

async function fetchAssets(): Promise<{ assets: Asset[]; warning: string }> {
  const response = await fetch("/api/cms/media");
  if (!response.ok) throw new Error(await responseError(response, "Unable to load media library."));
  return {
    assets: await response.json() as Asset[],
    warning: response.headers.get("X-Media-Warning") ?? "",
  };
}

function formatSize(bytes: number) {
  if (!bytes) return "Size unavailable";
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaAdmin() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<MediaFilter>("all");
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [type, setType] = useState<"image" | "video">("image");
  const [alt, setAlt] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    const result = await fetchAssets();
    setAssets(result.assets);
    setWarning(result.warning);
    setError("");
  }

  useEffect(() => {
    let cancelled = false;
    async function initialLoad() {
      try {
        const result = await fetchAssets();
        if (!cancelled) {
          setAssets(result.assets);
          setWarning(result.warning);
        }
      } catch (reason) {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Unable to load media library.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void initialLoad();
    return () => { cancelled = true; };
  }, []);

  async function uploadFile(file: File, endpoint: string, successMessage: string) {
    setUploading(true);
    setError("");
    setMessage("");
    const form = new FormData();
    form.append("file", file);
    form.append("alt", alt || file.name);
    try {
      const response = await fetch(endpoint, { method: endpoint.includes("/upload") ? "POST" : "PUT", body: form });
      if (!response.ok) throw new Error(await responseError(response, "Unable to save media."));
      await load();
      setMessage(successMessage);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save media.");
    } finally {
      setUploading(false);
    }
  }

  async function onUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) await uploadFile(file, "/api/cms/media/upload", "Media uploaded.");
    event.target.value = "";
  }

  async function replace(asset: Asset, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) await uploadFile(file, `/api/cms/media/${encodeURIComponent(asset.id)}`, `"${asset.name}" replaced.`);
    event.target.value = "";
  }

  async function addExternalMedia(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/cms/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, url, alt: alt || name, type }),
      });
      if (!response.ok) throw new Error(await responseError(response, "Unable to add media."));
      setName("");
      setUrl("");
      await load();
      setMessage("Media link added.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to add media.");
    }
  }

  async function remove(asset: Asset) {
    if (asset.usedBy.length) return;
    if (!window.confirm(`Permanently remove "${asset.name}" from the media library and website files?`)) return;
    setError("");
    setMessage("");
    try {
      const response = await fetch(`/api/cms/media/${encodeURIComponent(asset.id)}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await responseError(response, "Unable to remove media."));
      await load();
      setMessage(`"${asset.name}" removed.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to remove media.");
    }
  }

  async function copyPath(asset: Asset) {
    try {
      await navigator.clipboard.writeText(asset.url);
      setMessage("Media path copied.");
      setError("");
    } catch {
      setError("Unable to copy the media path. Copy it directly from the card.");
    }
  }

  const filteredAssets = useMemo(() => assets.filter((asset) => {
    const matchesType = filter === "all" || asset.type === filter || asset.type.startsWith(`${filter}/`);
    const matchesQuery = `${asset.name} ${asset.url} ${asset.alt} ${asset.usedBy.join(" ")}`
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    return matchesType && matchesQuery;
  }), [assets, filter, query]);
  const imageCount = assets.filter((asset) => asset.type.startsWith("image/") || asset.type === "image").length;
  const videoCount = assets.filter((asset) => asset.type.startsWith("video/") || asset.type === "video").length;

  return (
    <main className="p-5 lg:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Assets</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Media library</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718078]">
            Browse images and videos from the website and uploads. Replace a used file to keep its existing page links working.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#5c7067]">{imageCount} images</span>
          <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-[#5c7067]">{videoCount} videos</span>
        </div>
      </div>

      {error && <p role="alert" className="mt-5 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      {warning && <p role="status" className="mt-5 rounded-[6px] border border-[#d4af37]/30 bg-[#fff9e8] px-4 py-3 text-sm text-[#72571a]">{warning}</p>}
      {message && <p role="status" className="mt-5 rounded-[6px] border border-[#0b5d3b]/15 bg-[#edf6ef] px-4 py-3 text-sm text-[#0b5d3b]">{message}</p>}

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_.6fr]">
        <section className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
          <div className="flex items-center gap-2">
            <Upload size={17} className="text-[#0b5d3b]" />
            <h2 className="font-black text-[#18372b]">Upload media</h2>
          </div>
          <label className="mt-4 flex min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-[7px] border border-dashed border-[#0b5d3b]/30 bg-[#f8f6ee] px-5 text-center transition hover:bg-[#f4efdf]">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml,video/mp4,video/webm,video/ogg"
              className="sr-only"
              onChange={onUpload}
              disabled={uploading}
            />
            <Upload size={22} className="text-[#0b5d3b]" />
            <span className="mt-3 text-sm font-black text-[#18372b]">{uploading ? "Saving media..." : "Choose images or videos"}</span>
            <span className="mt-1 text-xs text-[#718078]">JPEG, PNG, WebP, GIF, SVG, MP4, WebM or OGG · up to 100 MB</span>
          </label>
          <label className="mt-3 block text-xs font-bold text-[#5c7067]">
            Default alt text
            <input
              value={alt}
              onChange={(event) => setAlt(event.target.value)}
              placeholder="Describe the image for accessibility"
              className="mt-1 h-10 w-full rounded-[5px] border border-[#0b5d3b]/15 px-3 text-sm font-normal"
            />
          </label>
        </section>

        <section className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
          <div className="flex items-center gap-2">
            <Globe2Icon />
            <h2 className="font-black text-[#18372b]">Add a media link</h2>
          </div>
          <p className="mt-2 text-xs leading-5 text-[#718078]">Register an existing hosted image or video URL.</p>
          <form onSubmit={addExternalMedia} className="mt-4 space-y-3">
            <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Media name" className="h-10 w-full rounded-[5px] border border-[#0b5d3b]/15 px-3 text-sm" />
            <input required type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://…" className="h-10 w-full rounded-[5px] border border-[#0b5d3b]/15 px-3 text-sm" />
            <div className="flex gap-3">
              <select value={type} onChange={(event) => setType(event.target.value as "image" | "video")} aria-label="Media type" className="h-10 rounded-[5px] border border-[#0b5d3b]/15 px-3 text-sm">
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
              <button type="submit" className="h-10 flex-1 rounded-[5px] bg-[#0b5d3b] px-4 text-xs font-black text-white hover:bg-[#063d28]">Add link</button>
            </div>
          </form>
        </section>
      </div>

      <div className="mt-6 overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
        <div className="flex flex-col gap-3 border-b border-[#0b5d3b]/10 p-4 sm:flex-row sm:items-center">
          <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[5px] border border-[#0b5d3b]/10 px-3">
            <Search size={16} className="shrink-0 text-[#718078]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search media name, path or usage" aria-label="Search media" className="min-w-0 flex-1 text-sm outline-none" />
          </div>
          <div className="flex gap-1">
            {(["all", "image", "video"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-[5px] px-3 py-2 text-xs font-bold capitalize ${
                  filter === value ? "bg-[#0b5d3b] text-white" : "text-[#718078] hover:bg-[#f8f6ee]"
                }`}
              >
                {value === "all" ? `All (${assets.length})` : value === "image" ? `Images (${imageCount})` : `Videos (${videoCount})`}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="p-10 text-center text-sm text-[#718078]">Loading website media...</p>
        ) : filteredAssets.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#718078]">No media matches this filter.</p>
        ) : (
          <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {filteredAssets.map((asset) => {
              const isVideo = asset.type.startsWith("video/") || asset.type === "video";
              const isLocal = asset.source !== "external" && asset.url.startsWith("/");
              const replaceInputId = `replace-${asset.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
              return (
                <article key={asset.id} className="overflow-hidden rounded-[7px] border border-[#0b5d3b]/10 bg-white">
                  <div className="relative grid h-44 place-items-center overflow-hidden bg-[#f4f3ed]">
                    {isVideo ? (
                      <video src={asset.url} controls preload="metadata" className="h-full w-full object-contain" aria-label={asset.name} />
                    ) : asset.url.startsWith("/") || asset.url.startsWith("http") ? (
                      <img src={asset.url} alt={asset.alt} className="h-full w-full object-cover" />
                    ) : (
                      <ImageIcon size={28} className="text-[#8b5e3c]" />
                    )}
                    <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-[#18372b]">
                      {asset.source === "website" ? "Site file" : asset.source === "upload" ? "Upload" : "External"}
                    </span>
                    <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#0b5d3b]">
                      {isVideo ? <Film size={14} /> : <ImageIcon size={14} />}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="truncate text-sm font-black text-[#18372b]" title={asset.name}>{asset.name}</p>
                    <p className="mt-1 truncate text-[11px] text-[#718078]" title={asset.url}>{asset.url}</p>
                    <div className="mt-3 flex items-center justify-between text-[10px] text-[#718078]">
                      <span>{asset.type} · {formatSize(asset.size)}</span>
                      <span>{asset.usedBy.length ? `Used in ${asset.usedBy.length} place${asset.usedBy.length === 1 ? "" : "s"}` : "Not currently referenced"}</span>
                    </div>
                    {asset.usedBy.length > 0 && (
                      <p className="mt-2 line-clamp-2 text-[10px] leading-4 text-[#5c7067]" title={asset.usedBy.join(", ")}>
                        Used by: {asset.usedBy.join(", ")}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-[#0b5d3b]/10 pt-3">
                      <button type="button" onClick={() => void copyPath(asset)} className="flex items-center gap-1.5 text-xs font-bold text-[#0b5d3b] hover:text-[#063d28]">
                        <Copy size={13} /> Copy path
                      </button>
                      <div className="flex items-center gap-3">
                        {isLocal && (
                          <label htmlFor={replaceInputId} className="cursor-pointer text-xs font-bold text-[#0b5d3b] hover:underline">
                            Replace
                            <input
                              id={replaceInputId}
                              type="file"
                              accept={asset.extension || (isVideo ? "video/*" : "image/*")}
                              className="sr-only"
                              onChange={(event) => void replace(asset, event)}
                              disabled={uploading}
                            />
                          </label>
                        )}
                        <button
                          type="button"
                          onClick={() => void remove(asset)}
                          disabled={asset.usedBy.length > 0}
                          title={asset.usedBy.length ? "This file is in use. Replace it or remove its references first." : "Permanently remove this media"}
                          aria-label={`Remove ${asset.name}`}
                          className="text-[#718078] hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

function Globe2Icon() {
  return <ImageIcon size={17} className="text-[#0b5d3b]" />;
}
