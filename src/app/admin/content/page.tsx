"use client";

import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

type Post = {
  id: string;
  title: string;
  category: string;
  status: string;
  updatedAt: string;
};

export default function ContentManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("updated");

  useEffect(() => {
    fetch("/api/posts").then((r) => r.json()).then(setPosts).catch(() => setPosts([]));
  }, []);

  async function createPost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title"));
    const response = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        slug: title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
        excerpt: form.get("excerpt"),
        content: form.get("content"),
        category: form.get("category"),
        status: form.get("status"),
      }),
    });
    if (response.ok) {
      setOpen(false);
      const next = await fetch("/api/posts").then((r) => r.json());
      setPosts(next);
    }
  }

  return (
    <main className="p-5 lg:p-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Editorial</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Content</h1>
        </div>
        <button onClick={() => setOpen(true)} className="flex h-11 items-center gap-2 rounded-[5px] bg-[#0b5d3b] px-5 text-sm font-black text-white">
          <Plus size={17} /> New post
        </button>
      </div>
      <div className="mt-7 overflow-hidden rounded-[6px] border border-[#0b5d3b]/10 bg-white">
        <div className="flex h-14 items-center border-b border-[#0b5d3b]/10 px-4">
          <Search size={16} className="text-[#718078]" />
          <input aria-label="Search content" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search content" className="h-full flex-1 px-3 text-sm outline-none" />
          <select aria-label="Sort content" value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-[5px] border border-[#0b5d3b]/15 px-2 text-xs font-bold text-[#18372b]">
            <option value="updated">Recently updated</option>
            <option value="title">Title A-Z</option>
            <option value="published">Published first</option>
          </select>
        </div>
        {posts
          .filter((post) => `${post.title} ${post.category}`.toLowerCase().includes(query.toLowerCase()))
          .sort((a, b) => {
            if (sort === "title") return a.title.localeCompare(b.title);
            if (sort === "published") return Number(b.status === "published") - Number(a.status === "published");
            return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
          })
          .map((post) => (
          <div key={post.id} className="grid grid-cols-[1fr_auto] items-center border-b border-[#0b5d3b]/8 px-5 py-4 last:border-0">
            <div>
              <p className="text-sm font-bold text-[#18372b]">{post.title}</p>
              <p className="mt-1 text-xs text-[#718078]">{post.category} · Updated recently</p>
            </div>
            <span className="rounded-[4px] bg-[#f8f6ee] px-3 py-1.5 text-xs font-bold text-[#5c7067]">{post.status}</span>
          </div>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#063d28]/40 p-4">
          <form onSubmit={createPost} className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-[6px] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-[#18372b]">Create post</h2>
              <button type="button" onClick={() => setOpen(false)} className="text-sm font-bold text-[#718078]">Close</button>
            </div>
            <div className="mt-6 grid gap-4">
              <label className="text-xs font-bold text-[#18372b]">Title<input required name="title" className="mt-2 h-11 w-full rounded-[4px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Category<input name="category" defaultValue="Programme update" className="mt-2 h-11 w-full rounded-[4px] border border-[#0b5d3b]/20 px-3 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Excerpt<textarea name="excerpt" rows={2} className="mt-2 w-full rounded-[4px] border border-[#0b5d3b]/20 px-3 py-2 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Content<textarea name="content" rows={7} className="mt-2 w-full rounded-[4px] border border-[#0b5d3b]/20 px-3 py-2 text-sm" /></label>
              <label className="text-xs font-bold text-[#18372b]">Status<select name="status" className="mt-2 h-11 w-full rounded-[4px] border border-[#0b5d3b]/20 px-3 text-sm"><option value="draft">Draft</option><option value="review">In review</option><option value="published">Published</option></select></label>
              <button className="h-11 rounded-[5px] bg-[#0b5d3b] text-sm font-black text-white">Save post</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
