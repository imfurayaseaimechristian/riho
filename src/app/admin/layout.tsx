"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BarChart3, FileText, ImageIcon, LayoutDashboard, Mail, Menu, MonitorCog, Settings, Users, X, ChartNoAxesCombined } from "lucide-react";

const items = [
  ["/admin", "Overview", LayoutDashboard],
  ["/admin/analytics", "Analytics", ChartNoAxesCombined],
  ["/admin/website", "Website content", MonitorCog],
  ["/admin/pages", "Pages", MonitorCog],
  ["/admin/content", "News & stories", FileText],
  ["/admin/programmes", "Programmes", BarChart3],
  ["/admin/media", "Media library", ImageIcon],
  ["/admin/enquiries", "Enquiries", Mail],
  ["/admin/impact", "Impact", BarChart3],
  ["/admin/team", "Team", Users],
  ["/admin/settings", "Settings", Settings],
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = (
    <nav className="px-3 py-5">
      {items.map(([href, label, Icon]) => {
        const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
        return (
          <Link key={href} href={href} onClick={() => setOpen(false)} className={`mb-1 flex h-11 items-center gap-3 rounded-[6px] px-4 text-sm font-bold transition ${active ? "bg-white text-[#063d28] shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
            <Icon size={18} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
  return (
    <div className="min-h-screen bg-[#f4f3ed]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] bg-[#063d28] text-white lg:block">
        <div className="flex h-[76px] items-center border-b border-white/10 px-6">
          <div>
            <p className="text-sm font-black tracking-[.08em]">ROCK OF HOPE</p>
            <p className="mt-1 text-[9px] font-bold tracking-[.24em] text-[#d4af37]">ADMIN CONSOLE</p>
          </div>
        </div>
        {nav}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-[#063d28]/50" aria-label="Close navigation" onClick={() => setOpen(false)} />
          <aside className="relative h-full w-[280px] bg-[#063d28] text-white shadow-2xl">
            <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
              <p className="text-sm font-black tracking-[.08em]">ROHO ADMIN</p>
              <button onClick={() => setOpen(false)} aria-label="Close navigation"><X size={20} /></button>
            </div>
            {nav}
          </aside>
        </div>
      )}
      <div className="lg:pl-[260px]">
        <header className="flex h-[76px] items-center justify-between border-b border-[#0b5d3b]/10 bg-white px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-[6px] border border-[#0b5d3b]/15 lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div>
              <p className="text-sm font-black text-[#18372b]">ROHO CMS</p>
              <p className="mt-0.5 hidden text-[11px] text-[#718078] sm:block">Website content management</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" target="_blank" className="hidden h-10 items-center rounded-[6px] border border-[#0b5d3b]/15 px-4 text-xs font-bold text-[#18372b] sm:flex">View website</Link>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#0b5d3b] text-xs font-black text-white" title="Administrator">A</div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
