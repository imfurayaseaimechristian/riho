"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Eye, FileText, Mail, Plus, TrendingUp } from "lucide-react";

export default function AdminOverview() {
  const [posts, setPosts] = useState<Array<{ title: string; category: string; status: string }>>([]);
  const [enquiries, setEnquiries] = useState<Array<{ id: string }>>([]);
  useEffect(() => {
    fetch("/api/posts").then((r) => r.json()).then(setPosts).catch(() => setPosts([]));
    fetch("/api/enquiries").then((r) => r.json()).then(setEnquiries).catch(() => setEnquiries([]));
  }, []);
  const stats = [
    ["Published content", String(posts.filter((post) => post.status === "published").length), FileText],
    ["New enquiries", String(enquiries.length), Mail],
    ["Monthly visitors", "2,418", Eye],
    ["Programme areas", "8", TrendingUp],
  ] as const;
  return (
    <main className="p-5 lg:p-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Content overview</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Good morning</h1>
        </div>
        <Link href="/admin/content" className="hidden h-11 items-center gap-2 rounded-[6px] bg-[#0b5d3b] px-5 text-sm font-black text-white sm:flex"><Plus size={16} /> Create post</Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, Icon]) => (
          <article key={label} className="rounded-[6px] border border-[#0b5d3b]/10 bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-[#718078]">{label}</p>
                <p className="mt-3 text-3xl font-black text-[#18372b]">{value}</p>
              </div>
              <div className="grid h-9 w-9 place-items-center rounded-[5px] bg-[#f8f6ee] text-[#0b5d3b]"><Icon size={17} /></div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_.6fr]">
        <section className="rounded-[6px] border border-[#0b5d3b]/10 bg-white">
          <div className="border-b border-[#0b5d3b]/10 px-5 py-4">
            <h2 className="font-black text-[#18372b]">Recent content</h2>
          </div>
          {(posts.length ? posts : [
            { title: "Community programme update", category: "Programme update", status: "Draft" },
            { title: "Preserving oral histories", category: "Story", status: "Published" },
          ]).slice(0, 5).map((post) => (
            <div key={post.title} className="flex items-center justify-between border-b border-[#0b5d3b]/8 px-5 py-4 last:border-0">
              <div>
                <p className="text-sm font-bold text-[#18372b]">{post.title}</p>
                <p className="mt-1 text-xs text-[#718078]">{post.category}</p>
              </div>
              <span className="rounded-[4px] bg-[#f8f6ee] px-3 py-1.5 text-xs font-bold capitalize text-[#5c7067]">{post.status}</span>
            </div>
          ))}
        </section>
        <section className="rounded-[6px] border border-[#0b5d3b]/10 bg-white p-5">
          <h2 className="font-black text-[#18372b]">Publishing</h2>
          <div className="mt-6 space-y-5">
            {[["Published", "72%"], ["In review", "18%"], ["Draft", "10%"]].map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between text-xs"><span className="font-bold text-[#5c7067]">{label}</span><span>{value}</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f4f3ed]"><div className="h-full rounded-full bg-[#0b5d3b]" style={{ width: value }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
