"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["About Us", "/about"],
  ["Our Programmes", "/programmes"],
  ["Our Impact", "/impact"],
  ["Get Involved", "/get-involved"],
  ["News & Stories", "/news"],
] as const;

function getSectionSurface() {
  const y = Math.min(85, window.innerHeight - 1);
  const section =
    document
      .elementsFromPoint(window.innerWidth / 2, y)
      .map((element) => element.closest("main section"))
      .find((candidate): candidate is Element => candidate !== null) ?? null;
  const sectionColor = section ? window.getComputedStyle(section).backgroundColor : "";
  const background =
    !sectionColor || sectionColor === "transparent" || sectionColor === "rgba(0, 0, 0, 0)"
      ? window.getComputedStyle(document.body).backgroundColor
      : sectionColor;

  return { section, background };
}

function getNavigationTextColor(background: string) {
  const channels = background.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  if (!channels || channels.length < 3) return "#063d28";

  const weights = [0.2126, 0.7152, 0.0722];
  const luminance = channels
    .map((channel) => {
      const normalized = channel / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : ((normalized + 0.055) / 1.055) ** 2.4;
    })
    .reduce((sum, channel, index) => sum + channel * weights[index], 0);

  return luminance < 0.4 ? "#f4efdf" : "#063d28";
}

export function Header({
  organisation = "ROCK OF HOPE",
  hiddenPageSlugs = [],
  pageTitles = {},
}: {
  organisation?: string;
  hiddenPageSlugs?: string[];
  pageTitles?: Record<string, string>;
}) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [headerSurface, setHeaderSurface] = useState("#f8f6ee");
  const pathname = usePathname();

  useEffect(() => {
    const saved = window.localStorage.getItem("roho-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = saved ? saved === "dark" : prefersDark;
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";

    let frame = 0;
    const themeFrame = window.requestAnimationFrame(() => setDark(nextDark));
    const updateHeader = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);
      const { section, background } = getSectionSurface();
      setOverHero(section === document.querySelector("main > section"));
      setHeaderSurface(background);
    };
    const scheduleHeaderUpdate = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateHeader);
    };
    scheduleHeaderUpdate();
    window.addEventListener("scroll", scheduleHeaderUpdate, { passive: true });
    window.addEventListener("resize", scheduleHeaderUpdate);
    return () => {
      window.cancelAnimationFrame(themeFrame);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleHeaderUpdate);
      window.removeEventListener("resize", scheduleHeaderUpdate);
    };
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    window.localStorage.setItem("roho-theme", nextDark ? "dark" : "light");
    const { section, background } = getSectionSurface();
    setOverHero(section === document.querySelector("main > section"));
    setHeaderSurface(background);
  }

  const isHome = pathname === "/";
  const isHomeHero = isHome && overHero;
  const isHomeFirstScreen = isHomeHero && !scrolled;
  const navigationTextColor = isHomeFirstScreen
    ? "#000000"
    : getNavigationTextColor(headerSurface);

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 border-b border-current/10 transition-[background-color,box-shadow] duration-300 ${
        scrolled && !isHomeHero ? "shadow-sm" : ""
      }`}
      style={{
        backgroundColor: isHomeHero ? "transparent" : headerSurface,
        color: navigationTextColor,
      }}
    >
      <div className="content-shell flex h-[84px] items-center justify-between">

        {/* Logo & Brand Name */}
        <Link href="/" aria-label="ROHO home" className="group flex items-center gap-3">
          <div className="theme-logo-dark relative overflow-hidden rounded-full border border-[#d4af37]/50 bg-[#063d28] p-0.5 shadow-sm transition-transform group-hover:scale-105">
            <Image
              src="/roho-logo-dark.png"
              alt="ROHO Logo"
              width={52}
              height={52}
              className="h-[50px] w-[50px] rounded-full object-cover"
            />
          </div>
          <div className="theme-logo-light relative overflow-hidden rounded-full border border-[#d4af37]/50 bg-white p-0.5 shadow-sm">
            <Image
              src="/roho-logo-light.png"
              alt="ROHO Logo"
              width={52}
              height={52}
              className="h-[50px] w-[50px] rounded-full object-contain"
            />
          </div>
          <div className="theme-brand-copy leading-none">
            <span
              className="display-font block text-[15px] font-black tracking-[.08em]"
              style={{ color: navigationTextColor }}
            >
              {organisation}
            </span>
            <span className="mt-1 block text-[10px] font-bold tracking-[.3em] text-[#d4af37]">
              R O H O · RWANDA
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(([defaultLabel, href]) => {
            const slug = href.slice(1);
            if (hiddenPageSlugs.includes(slug)) return null;
            const label = pageTitles[slug] ?? defaultLabel;
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-[13px] font-bold text-current transition-opacity hover:opacity-70 ${
                  isActive ? "font-extrabold" : ""
                }`}
                style={{ color: navigationTextColor }}
              >
                {label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-[#d4af37]" />
                )}
              </Link>
            );
          })}

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle grid h-10 w-10 place-items-center rounded-lg border border-current/30 text-current transition-colors hover:bg-current/10"
            style={{ color: navigationTextColor }}
            aria-label={dark ? "Use light mode" : "Use dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Primary Action Button */}
          {!hiddenPageSlugs.includes("contact") && (
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 rounded-[4px] px-5 py-2.5 text-[13px] font-extrabold transition-all active:translate-y-0.5 ${
                dark
                  ? "bg-[#0b5d3b] text-white shadow-sm hover:bg-[#063d28]"
                  : "bg-[#d4af37] text-black shadow-md hover:bg-[#e2c45a]"
              }`}
            >
              Contact us <ArrowUpRight size={15} />
            </Link>
          )}
        </nav>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle grid h-11 w-11 place-items-center rounded-lg border border-current/30 text-current"
            style={{ color: navigationTextColor }}
            aria-label={dark ? "Use light mode" : "Use dark mode"}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg border border-current/30 text-current"
            style={{ color: navigationTextColor }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile Animated Drawer Navigation */}
      {open && (
        <nav
          className="overflow-hidden border-t border-current/15 px-5 pb-6 pt-4 lg:hidden"
          style={{
            backgroundColor: headerSurface,
            color: getNavigationTextColor(headerSurface),
          }}
          aria-label="Mobile navigation"
        >
          <div className="content-shell flex flex-col space-y-1">
            {links.map(([defaultLabel, href]) => {
              const slug = href.slice(1);
              if (hiddenPageSlugs.includes(slug)) return null;
              const label = pageTitles[slug] ?? defaultLabel;
              return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`border-b border-current/10 py-3.5 text-sm font-bold text-current transition-opacity hover:opacity-70 ${
                  pathname === href ? "font-extrabold" : ""
                }`}
              >
                {label}
              </Link>
              );
            })}
            {!hiddenPageSlugs.includes("contact") && (
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className={`mt-4 flex items-center justify-center gap-2 rounded-[4px] px-5 py-3.5 text-center text-sm font-extrabold shadow ${
                  dark ? "bg-[#0b5d3b] text-white" : "bg-[#d4af37] text-black"
                }`}
              >
                Contact us <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
        </nav>
      )}

    </header>
  );
}
