import Link from "next/link";
import Image from "next/image";
import { getContentBlock, getSiteSetting } from "@/lib/content";
import { ArrowUpRight, Mountain } from "lucide-react";
import { GoldenArcDivider } from "@/components/brand-patterns";

export async function Footer() {
  const organisation = await getSiteSetting("siteName", "ROCK OF HOPE (ROHO)");
  const tagline = await getSiteSetting("tagline", "Preserving heritage. Empowering people. Building hope.");
  const description = await getContentBlock("footer", "description", "An independent non-profit initiative working to preserve cultural heritage, strengthen community participation and advance inclusive, sustainable development.");
  return (
    <footer className="relative overflow-hidden bg-[#063d28] text-white">
      <div className="footer-background-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="content-shell relative z-10 grid grid-cols-2 gap-x-6 gap-y-7 py-8 md:grid-cols-[1.4fr_.7fr_.7fr] md:gap-8 md:py-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex min-h-[54px] items-center">
            <div className="theme-logo-dark relative rounded-full border border-[#d4af37]/60 bg-[#063d28] p-0.5 shadow-md">
              <Image src="/roho-logo-dark.png" alt="ROHO Logo" width={54} height={54} className="h-[52px] w-[52px] rounded-full object-cover" />
            </div>
            <div className="theme-logo-light relative rounded-full border border-[#d4af37]/60 bg-white p-0.5 shadow-md">
              <Image src="/roho-logo-light.png" alt="ROHO Logo" width={54} height={54} className="h-[52px] w-[52px] rounded-full object-contain" />
            </div>
            <div className="theme-brand-copy ml-3.5">
              <p className="display-font text-sm font-black tracking-[.08em]">{organisation}</p>
              <p className="mt-1 text-[10px] font-bold tracking-[.3em] text-[#d4af37]">ROHO · RWANDA</p>
            </div>
          </div>
          <p className="serif-font mt-4 max-w-md text-sm leading-6 text-white/85">
            {description}
          </p>

          {/* Golden Arc Divider Motif */}
          <GoldenArcDivider className="justify-start py-0" />

          <div className="inline-flex items-center gap-2 rounded-full bg-[#d4af37]/20 px-4 py-1.5 text-xs font-bold text-[#d4af37] border border-[#d4af37]/30 shadow-sm">
            <Mountain size={14} className="text-[#d4af37]" />
            Empowering Communities. Preserving Heritage. Building Hope.
          </div>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[.22em] text-[#d4af37]">Explore</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/85">
            <Link href="/about" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>About us</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/programmes" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>Our programmes</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/impact" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>Our impact</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/news" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>News & stories</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[.22em] text-[#d4af37]">Connect</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/85">
            <Link href="/get-involved" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>Get involved</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/contact" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>Contact ROHO</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link href="/privacy" className="hover:text-[#d4af37] transition-colors flex items-center justify-between group">
              <span>Privacy notice</span>
              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="content-shell flex flex-col gap-2 py-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Rock of Hope (ROHO). All rights reserved.</p>
          <p className="serif-font italic">{tagline}</p>
        </div>
      </div>
    </footer>
  );
}
