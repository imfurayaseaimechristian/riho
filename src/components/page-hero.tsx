import { getContentBlock } from "@/lib/content";
import { GoldenArcDivider } from "@/components/brand-patterns";

export async function PageHero({ page, eyebrow, title, intro, dark = false }: { page: string; eyebrow: string; title: string; intro: string; dark?: boolean }) {
  eyebrow = await getContentBlock(page, "hero-eyebrow", eyebrow);
  title = await getContentBlock(page, "hero-title", title);
  intro = await getContentBlock(page, "hero-intro", intro);
  return (
    <section className={dark ? "bg-[#063d28] text-white" : "bg-[#f8f6ee] text-[#18372b]"}>
      <div className="content-shell pt-32 sm:pt-36 pb-16 sm:pb-20">
        <p className="text-xs font-black uppercase tracking-[.18em] text-[#d4af37]">{eyebrow}</p>
        <h1 className={`display-font mt-5 max-w-[800px] text-5xl leading-[1.05] sm:text-7xl ${dark ? "text-white" : "text-[#0b5d3b]"}`}>{title}</h1>
        <p className={`mt-7 max-w-[700px] text-lg leading-8 ${dark ? "text-white/75" : "text-[#5c7067]"}`}>{intro}</p>
        <GoldenArcDivider className="justify-start mt-8" />
      </div>
    </section>
  );
}
