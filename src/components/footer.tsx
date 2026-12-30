import Link from "next/link";
import Image from "next/image";
import { getContentBlock, getSiteSetting } from "@/lib/content";

export async function Footer() {
  const organisation = await getSiteSetting("siteName", "ROCK OF HOPE (ROHO)");
  const tagline = await getSiteSetting("tagline", "Preserving heritage. Empowering people. Building hope.");
  const description = await getContentBlock("footer", "description", "An independent non-profit initiative working to preserve cultural heritage, strengthen community participation and advance inclusive, sustainable development.");
  const logo = await getContentBlock("footer", "logo-image", "/roho-main-logo.png");
  return (
    <footer className="bg-[#063d28] text-white">
      <div className="content-shell grid gap-12 py-16 md:grid-cols-[1.4fr_.7fr_.7fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src={logo} alt="" width={58} height={58} className="h-[58px] w-[58px] rounded-full bg-white object-contain" />
            <div>
              <p className="text-sm font-black tracking-[.08em]">{organisation}</p>
              <p className="mt-1 text-[10px] font-bold tracking-[.25em] text-[#d4af37]">ROHO</p>
            </div>
          </div>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/75">
            {description}
          </p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#d4af37]">Explore</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/80">
            <Link href="/about">About us</Link>
            <Link href="/programmes">Our programmes</Link>
            <Link href="/impact">Our impact</Link>
            <Link href="/news">News & stories</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#d4af37]">Connect</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/80">
            <Link href="/get-involved">Get involved</Link>
            <Link href="/contact">Contact ROHO</Link>
            <Link href="/privacy">Privacy notice</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="content-shell flex flex-col gap-3 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Rock of Hope (ROHO). All rights reserved.</p>
          <p>{tagline}</p>
        </div>
      </div>
    </footer>
  );
}
