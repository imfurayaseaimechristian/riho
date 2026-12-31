"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["About Us", "/about"],
  ["Our Programmes", "/programmes"],
  ["Our Impact", "/impact"],
  ["Get Involved", "/get-involved"],
  ["News & Stories", "/news"],
];

export function Header({
  logo = "/roho-main-logo.png",
  organisation = "ROCK OF HOPE",
}: {
  logo?: string;
  organisation?: string;
}) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const saved = window.localStorage.getItem("roho-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = saved ? saved === "dark" : prefersDark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    window.localStorage.setItem("roho-theme", nextDark ? "dark" : "light");
  }

  const isHome = pathname === "/";
  const isImpact = pathname === "/impact";

  // Navigation background matching the hero section before scroll:
  // - Home: Photo hero background (transparent photo overlay before scroll)
  // - Impact: Green hero background (bg-[#063d28] before scroll)
  // - Other pages: Ivory hero background (bg-[#f8f6ee] before scroll)
  // After scroll: normal Warm Ivory background across all pages.
  const isDarkHeroNav = (isHome || isImpact) && !scrolled;

  const headerBackground = isHome
    ? scrolled
      ? "bg-[#f8f6ee]/95 backdrop-blur-xl text-[#18372b] shadow-none border-none"
      : "bg-gradient-to-b from-black/80 via-black/45 to-transparent text-white shadow-none border-none"
    : isImpact
    ? scrolled
      ? "bg-[#f8f6ee]/95 backdrop-blur-xl text-[#18372b] shadow-none border-none"
      : "bg-[#063d28] text-white shadow-none border-none"
    : "bg-[#f8f6ee] text-[#18372b] shadow-none border-none";

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBackground}`}
    >
      <div className="content-shell flex h-[84px] items-center justify-between">

        {/* Logo & Brand Name */}
        <Link href="/" aria-label="ROHO home" className="group flex items-center gap-3">
          <div className="relative overflow-hidden rounded-full p-0.5 border border-[#d4af37]/50 transition-transform group-hover:scale-105 bg-white shadow-sm">
            <Image
              src={logo}
              alt="ROHO Logo"
              width={52}
              height={52}
              className="h-[50px] w-[50px] rounded-full object-contain bg-white"
            />
          </div>
          <div className="leading-none">
            <span
              className={`display-font block text-[15px] font-black tracking-[.08em] transition-colors ${
                isDarkHeroNav ? "text-white" : "text-[#0b5d3b]"
              }`}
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
          {links.map(([label, href]) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative text-[13px] font-bold transition-colors py-1 ${
                  isActive
                    ? "text-[#0b5d3b] dark:text-[#d4af37] font-extrabold"
                    : isDarkHeroNav
                    ? "text-white/90 hover:text-[#d4af37]"
                    : "text-[#18372b] hover:text-[#0b5d3b]"
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-tab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-[#d4af37]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`theme-toggle grid h-10 w-10 place-items-center rounded-lg border transition-colors ${
              isDarkHeroNav
                ? "border-white/30 text-white hover:bg-white/15"
                : "border-[#0b5d3b]/15 text-[#0b5d3b] hover:bg-[#0b5d3b]/10"
            }`}
            aria-label={dark ? "Use light mode" : "Use dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Primary Action Button */}
          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 rounded-[4px] px-5 py-2.5 text-[13px] font-extrabold transition-all active:translate-y-0.5 ${
              isDarkHeroNav
                ? "bg-[#d4af37] text-[#063d28] shadow-md hover:bg-[#e2c45a]"
                : "bg-[#0b5d3b] text-white shadow-sm hover:bg-[#063d28]"
            }`}
          >
            Contact us <ArrowUpRight size={15} />
          </Link>
        </nav>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className={`theme-toggle grid h-11 w-11 place-items-center rounded-lg border ${
              isDarkHeroNav
                ? "border-white/30 text-white"
                : "border-[#0b5d3b]/20 text-[#0b5d3b]"
            }`}
            aria-label={dark ? "Use light mode" : "Use dark mode"}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            className={`grid h-11 w-11 place-items-center rounded-lg border ${
              isDarkHeroNav
                ? "border-white/30 text-white"
                : "border-[#0b5d3b]/20 text-[#0b5d3b]"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile Animated Drawer Navigation */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`overflow-hidden border-t px-5 pb-6 pt-4 lg:hidden ${
              isDarkHeroNav
                ? "border-white/15 bg-[#063d28] text-white"
                : "border-[#0b5d3b]/10 bg-[#f8f6ee] text-[#18372b]"
            }`}
            aria-label="Mobile navigation"
          >
            <div className="content-shell flex flex-col space-y-1">
              {links.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-current/10 py-3.5 text-sm font-bold transition-colors ${
                    pathname === href
                      ? "text-[#0b5d3b] font-extrabold"
                      : isDarkHeroNav
                      ? "text-white"
                      : "text-[#18372b]"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-[4px] bg-[#0b5d3b] px-5 py-3.5 text-center text-sm font-extrabold text-white shadow"
              >
                Contact us <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </motion.header>
  );
}
