"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["About", "/about"],
  ["Programmes", "/programmes"],
  ["Our impact", "/impact"],
  ["Get involved", "/get-involved"],
  ["News", "/news"],
];

export function Header({ logo = "/roho-main-logo.png", organisation = "ROCK OF HOPE" }: { logo?: string; organisation?: string }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("roho-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = saved ? saved === "dark" : prefersDark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    window.localStorage.setItem("roho-theme", nextDark ? "dark" : "light");
  }

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[#0b5d3b]/10 bg-white/95 backdrop-blur">
      <div className="content-shell flex h-[76px] items-center justify-between">
        <Link href="/" aria-label="ROHO home" className="flex items-center gap-3">
          <Image src={logo} alt="" width={58} height={58} className="h-[58px] w-[58px] rounded-full object-contain" />
          <div className="leading-none">
            <span className="block text-[15px] font-black tracking-[.08em] text-[#0b5d3b]">{organisation}</span>
            <span className="mt-1 block text-[10px] font-bold tracking-[.28em] text-[#d4af37]">R O H O</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-[13px] font-bold text-[#18372b] transition hover:text-[#0b5d3b]">
              {label}
            </Link>
          ))}
          <button type="button" onClick={toggleTheme} className="theme-toggle grid h-10 w-10 place-items-center rounded-[4px] border border-[#0b5d3b]/15 text-[#0b5d3b]" aria-label={dark ? "Use light mode" : "Use dark mode"}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/contact" className="rounded-[4px] bg-[#0b5d3b] px-5 py-3 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#063d28]">
            Contact us
          </Link>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" onClick={toggleTheme} className="theme-toggle grid h-11 w-11 place-items-center rounded-[4px] border border-[#0b5d3b]/20 text-[#0b5d3b]" aria-label={dark ? "Use light mode" : "Use dark mode"}>
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-[4px] border border-[#0b5d3b]/20 text-[#0b5d3b]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#0b5d3b]/10 bg-white px-5 pb-6 pt-4 lg:hidden" aria-label="Mobile navigation">
          <div className="content-shell flex flex-col">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-[#0b5d3b]/10 py-4 text-sm font-bold">
                {label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-5 rounded-[4px] bg-[#0b5d3b] px-5 py-4 text-center text-sm font-bold text-white">
              Contact us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
