"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, FileText, Globe2, Search, Save, Trash2 } from "lucide-react";
import type { ManagedSitePage } from "@/lib/site-pages";

type ContentBlock = {
  id?: string;
  page: string;
  section: string;
  label: string;
  key: string;
  value: string;
  type: string;
  link?: string | null;
  image?: string | null;
  visible: boolean;
  order: number;
};

async function getError(response: Response, fallback: string) {
  const body = await response.json().catch(() => null);
  return typeof body?.error === "string" ? body.error : fallback;
}

export default function PagesAdmin() {
  const [pages, setPages] = useState<ManagedSitePage[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [query, setQuery] = useState("");
  const [loadingPages, setLoadingPages] = useState(true);
  const [loadingBlocks, setLoadingBlocks] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const selectedPage = pages.find((page) => page.slug === selectedSlug) ?? null;

  async function loadBlocks(slug: string) {
    setLoadingBlocks(true);
    setError("");
    try {
      const response = await fetch(`/api/cms/content?page=${encodeURIComponent(slug)}`);
      if (!response.ok) throw new Error(await getError(response, "Unable to load page content."));
      setBlocks(await response.json() as ContentBlock[]);
    } catch (reason) {
      setBlocks([]);
      setError(reason instanceof Error ? reason.message : "Unable to load page content.");
    } finally {
      setLoadingBlocks(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/cms/pages");
        if (!response.ok) throw new Error(await getError(response, "Unable to load pages."));
        const result = await response.json() as ManagedSitePage[];
        if (cancelled) return;
        setPages(result);
        setSelectedSlug((current) => current && result.some((page) => page.slug === current) ? current : result[0]?.slug ?? null);
        setLoadingBlocks(result.length > 0);
      } catch (reason) {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Unable to load pages.");
      } finally {
        if (!cancelled) setLoadingPages(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!selectedSlug) return;
    const slug = selectedSlug;
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch(`/api/cms/content?page=${encodeURIComponent(slug)}`);
        if (!response.ok) throw new Error(await getError(response, "Unable to load page content."));
        const result = await response.json() as ContentBlock[];
        if (!cancelled) setBlocks(result);
      } catch (reason) {
        if (cancelled) return;
        setBlocks([]);
        setError(reason instanceof Error ? reason.message : "Unable to load page content.");
      } finally {
        if (!cancelled) setLoadingBlocks(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [selectedSlug]);

  function updateBlock(index: number, patch: Partial<ContentBlock>) {
    setBlocks((current) => current.map((block, blockIndex) =>
      blockIndex === index ? { ...block, ...patch } : block,
    ));
    setMessage("");
  }

  async function savePageName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedPage) return;
    setBusy(true);
    setError("");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const page = { ...selectedPage, title: String(form.get("title")).trim() };
    try {
      const response = await fetch("/api/cms/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(page),
      });
      if (!response.ok) throw new Error(await getError(response, "Unable to save the page name."));
      const saved = await response.json() as ManagedSitePage;
      setPages((current) => current.map((item) => item.slug === saved.slug ? saved : item));
      setMessage("Page name saved.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save the page name.");
    } finally {
      setBusy(false);
    }
  }

  async function setPageStatus(status: "published" | "hidden" | "deleted") {
    if (!selectedPage) return;
    if (status === "deleted" && !window.confirm(
      `Permanently remove "${selectedPage.title}" from the website? Visitors will no longer be able to open this page.`,
    )) return;

    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/cms/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...selectedPage, status }),
      });
      if (!response.ok) throw new Error(await getError(response, "Unable to update page status."));

      if (status === "deleted") {
        const remaining = pages.filter((page) => page.slug !== selectedPage.slug);
        setPages(remaining);
        setSelectedSlug(remaining[0]?.slug ?? null);
      } else {
        const saved = await response.json() as ManagedSitePage;
        setPages((current) => current.map((page) => page.slug === saved.slug ? saved : page));
        setMessage(status === "hidden" ? "Page hidden from the website." : "Page restored and published.");
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to update page status.");
    } finally {
      setBusy(false);
    }
  }

  async function saveContent() {
    if (!selectedPage) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      for (const block of blocks) {
        const response = await fetch("/api/cms/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(block),
        });
        if (!response.ok) throw new Error(await getError(response, `Unable to save "${block.label}".`));
      }
      setMessage("Page content saved.");
      await loadBlocks(selectedPage.slug);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to save page content.");
    } finally {
      setBusy(false);
    }
  }

  const filteredPages = pages.filter((page) =>
    `${page.title} ${page.slug}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main className="p-5 lg:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Site structure</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Pages</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718078]">
            Select a page to rename it, edit its website content, hide it temporarily, or remove it from the site.
          </p>
        </div>
        <span className="inline-flex h-9 items-center gap-2 self-start rounded-full bg-white px-3 text-xs font-bold text-[#5c7067] shadow-sm sm:self-auto">
          <Globe2 size={14} className="text-[#0b5d3b]" /> {pages.length} pages
        </span>
      </div>

      {error && <p role="alert" className="mt-5 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="mt-5 rounded-[6px] border border-[#0b5d3b]/15 bg-[#edf6ef] px-4 py-3 text-sm text-[#0b5d3b]">{message}</p>}

      <div className="mt-7 grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="h-fit overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
          <div className="flex h-12 items-center gap-2 border-b border-[#0b5d3b]/10 px-4">
            <Search size={16} className="text-[#718078]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a page"
              aria-label="Search pages"
              className="h-full min-w-0 flex-1 text-sm outline-none"
            />
          </div>
          {loadingPages ? (
            <p className="p-6 text-center text-sm text-[#718078]">Loading pages...</p>
          ) : filteredPages.length === 0 ? (
            <p className="p-6 text-center text-sm text-[#718078]">No pages match your search.</p>
          ) : (
            <div className="max-h-[70vh] overflow-y-auto p-2">
              {filteredPages.map((page) => {
                const isSelected = selectedSlug === page.slug;
                return (
                  <button
                    key={page.slug}
                    type="button"
                    onClick={() => {
                      setLoadingBlocks(true);
                      setSelectedSlug(page.slug);
                      setMessage("");
                      setError("");
                    }}
                    className={`mb-1 flex w-full items-center justify-between gap-3 rounded-[6px] px-3 py-3 text-left transition-colors last:mb-0 ${
                      isSelected ? "bg-[#edf4ef]" : "hover:bg-[#faf9f4]"
                    }`}
                    aria-current={isSelected ? "page" : undefined}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-[#18372b]">{page.title}</span>
                      <span className="mt-1 block text-xs text-[#718078]">/{page.slug === "home" ? "" : page.slug}</span>
                    </span>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${
                      page.status === "hidden" ? "bg-[#f4f3ed] text-[#718078]" : "bg-[#edf6ef] text-[#0b5d3b]"
                    }`}>
                      {page.status}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {selectedPage ? (
          <section className="min-w-0 space-y-5">
            <article className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[.14em] text-[#8b5e3c]">Page settings</p>
                  <h2 className="mt-1 text-xl font-black text-[#18372b]">{selectedPage.title}</h2>
                  <p className="mt-1 text-sm text-[#718078]">/{selectedPage.slug === "home" ? "" : selectedPage.slug}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedPage.status === "published" ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void setPageStatus("hidden")}
                      className="inline-flex h-9 items-center gap-2 rounded-[5px] border border-[#0b5d3b]/15 px-3 text-xs font-bold text-[#0b5d3b] hover:bg-[#edf6ef] disabled:opacity-50"
                    >
                      <EyeOff size={14} /> Hide temporarily
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void setPageStatus("published")}
                      className="inline-flex h-9 items-center gap-2 rounded-[5px] bg-[#0b5d3b] px-3 text-xs font-bold text-white hover:bg-[#063d28] disabled:opacity-50"
                    >
                      <Eye size={14} /> Restore page
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void setPageStatus("deleted")}
                    className="inline-flex h-9 items-center gap-2 rounded-[5px] border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={14} /> Remove permanently
                  </button>
                </div>
              </div>

              <form onSubmit={savePageName} className="mt-6 flex flex-col gap-3 border-t border-[#0b5d3b]/10 pt-5 sm:flex-row sm:items-end">
                <label className="flex-1 text-xs font-bold text-[#18372b]">
                  Page name
                  <input
                    key={selectedPage.slug}
                    name="title"
                    required
                    maxLength={100}
                    defaultValue={selectedPage.title}
                    className="mt-2 h-11 w-full rounded-[6px] border border-[#0b5d3b]/20 px-3 text-sm"
                  />
                </label>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white hover:bg-[#063d28] disabled:opacity-50"
                >
                  <Save size={16} /> Save name
                </button>
              </form>
            </article>

            <article className="overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
              <div className="flex flex-col gap-3 border-b border-[#0b5d3b]/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-black text-[#18372b]">Page content</h2>
                  <p className="mt-1 text-xs text-[#718078]">Edit copy and media used on this page.</p>
                </div>
                <button
                  type="button"
                  disabled={busy || loadingBlocks || blocks.length === 0}
                  onClick={() => void saveContent()}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[6px] bg-[#0b5d3b] px-4 text-xs font-black text-white hover:bg-[#063d28] disabled:opacity-50"
                >
                  <Save size={15} /> Save content
                </button>
              </div>

              {loadingBlocks ? (
                <p className="p-8 text-center text-sm text-[#718078]">Loading page content...</p>
              ) : blocks.length === 0 ? (
                <p className="p-8 text-center text-sm text-[#718078]">No editable content blocks are available for this page.</p>
              ) : (
                <div className="divide-y divide-[#0b5d3b]/10">
                  {blocks.map((block, index) => (
                    <div key={`${block.page}-${block.key}`} className="grid gap-3 p-5 lg:grid-cols-[minmax(130px,.55fr)_minmax(0,1.45fr)]">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[.12em] text-[#8b5e3c]">{block.section}</p>
                        <p className="mt-1 text-sm font-bold text-[#18372b]">{block.label}</p>
                        <p className="mt-1 text-[11px] text-[#718078]">{block.type}</p>
                      </div>
                      <div className="space-y-3">
                        <textarea
                          aria-label={`${block.label} text`}
                          rows={block.value.length > 120 ? 4 : 2}
                          value={block.value}
                          onChange={(event) => updateBlock(index, { value: event.target.value })}
                          className="w-full rounded-[6px] border border-[#0b5d3b]/15 px-3 py-2 text-sm leading-6 text-[#18372b]"
                        />
                        {(block.type === "image" || block.image) && (
                          <label className="block text-xs font-bold text-[#5c7067]">
                            Image path
                            <input
                              value={block.image ?? ""}
                              onChange={(event) => updateBlock(index, { image: event.target.value })}
                              className="mt-1 h-10 w-full rounded-[5px] border border-[#0b5d3b]/15 px-3 text-sm font-normal"
                            />
                          </label>
                        )}
                        {block.link !== undefined && block.link !== null && (
                          <label className="block text-xs font-bold text-[#5c7067]">
                            Link
                            <input
                              value={block.link}
                              onChange={(event) => updateBlock(index, { link: event.target.value })}
                              className="mt-1 h-10 w-full rounded-[5px] border border-[#0b5d3b]/15 px-3 text-sm font-normal"
                            />
                          </label>
                        )}
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#5c7067]">
                          <input
                            type="checkbox"
                            checked={block.visible}
                            onChange={(event) => updateBlock(index, { visible: event.target.checked })}
                            className="accent-[#0b5d3b]"
                          />
                          Show this content on the website
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>

            <p className="flex items-start gap-2 text-xs leading-5 text-[#718078]">
              <FileText size={14} className="mt-0.5 shrink-0" />
              Permanently removed pages are taken offline and no longer appear in this list. Hidden pages can be restored at any time.
            </p>
          </section>
        ) : (
          !loadingPages && <p className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-8 text-center text-sm text-[#718078]">There are no pages to manage.</p>
        )}
      </div>
    </main>
  );
}
