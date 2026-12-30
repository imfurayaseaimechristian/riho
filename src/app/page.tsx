import Link from "next/link";
import { ArrowRight, HeartHandshake, Mountain, Palette, Sprout, Users } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { getContentBlock } from "@/lib/content";

const focusAreas = [
  { title: "Cultural heritage", text: "Preserving knowledge, arts, music, dance, clothing, crafts and oral histories.", icon: Palette },
  { title: "Community tourism", text: "Supporting responsible tourism that keeps opportunity close to communities.", icon: Mountain },
  { title: "Youth pathways", text: "Building practical skills, mentorship and routes towards work and enterprise.", icon: Users },
  { title: "Women’s empowerment", text: "Advancing technical, business and leadership opportunities for women.", icon: HeartHandshake },
  { title: "Creative livelihoods", text: "Helping artisans improve quality and reach responsible markets.", icon: Palette },
  { title: "Environment & inclusion", text: "Encouraging stewardship and wider participation in community life.", icon: Sprout },
];

export default async function Home() {
  const heroEyebrow = await getContentBlock("home", "hero-eyebrow", "Rwanda · Community-led futures");
  const heroTitle = await getContentBlock("home", "hero-title", "Preserving heritage.");
  const heroHighlight = await getContentBlock("home", "hero-highlight", "Empowering communities.");
  const heroTitleEnd = await getContentBlock("home", "hero-title-end", "Building hope.");
  const heroIntro = await getContentBlock("home", "hero-intro", "Rock of Hope (ROHO) works with communities to protect cultural heritage, strengthen skills and create inclusive opportunities for sustainable development.");
  const heroImage = await getContentBlock("home", "hero-image", "/images/modern-city.jpg");
  const heroImageAlt = await getContentBlock("home", "hero-image-alt", "Illustrative modern city skyline");
  const primaryButton = await getContentBlock("home", "hero-primary-button", "Explore our programmes");
  const primaryLink = await getContentBlock("home", "hero-primary-link", "/programmes");
  const secondaryButton = await getContentBlock("home", "hero-secondary-button", "Get involved");
  const secondaryLink = await getContentBlock("home", "hero-secondary-link", "/get-involved");
  const welcomeEyebrow = await getContentBlock("home", "welcome-eyebrow", "Welcome to ROHO");
  const welcomeTitle = await getContentBlock("home", "welcome-title", "Culture is a foundation, not a relic.");
  const welcomeText = await getContentBlock("home", "welcome-text", "Culture, knowledge, creativity and natural resources are important foundations for strong communities. ROHO connects these assets with practical learning and opportunities for young people, women, artisans, cultural practitioners and communities.");
  const approachEyebrow = await getContentBlock("home", "approach-eyebrow", "A community-centred approach");
  const approachTitle = await getContentBlock("home", "approach-title", "Lasting change begins with listening.");
  const approachSupport = await getContentBlock("home", "approach-support", "Support our work");
  const approachPartner = await getContentBlock("home", "approach-partner", "Become a partner");
  return (
    <SiteShell page="home">
      <section className="relative overflow-hidden bg-[#063d28] text-white">
        <div className="absolute inset-0 opacity-20 soft-pattern" />
        <div className="absolute -bottom-28 right-[-8%] h-[420px] w-[58%] rounded-[100%] border-[70px] border-[#d4af37]/15" />
        <div className="content-shell relative grid min-h-[650px] items-center gap-10 py-16 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-[680px]">
            <p className="mb-6 flex items-center gap-3 text-xs font-black uppercase tracking-[.22em] text-[#d4af37]">
              <span className="h-px w-10 bg-[#d4af37]" />
              {heroEyebrow}
            </p>
            <h1 className="display-font text-[46px] leading-[1.03] font-normal sm:text-[62px] lg:text-[78px]">
              {heroTitle}<br />
              <span className="text-[#d4af37]">{heroHighlight}</span><br />
              {heroTitleEnd}
            </h1>
            <p className="mt-7 max-w-[620px] text-lg leading-8 text-white/78">
              {heroIntro}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={primaryLink} className="inline-flex items-center justify-center gap-3 rounded-[4px] bg-[#d4af37] px-7 py-4 text-sm font-black text-[#063d28] transition hover:bg-[#e2c45a]">
                {primaryButton} <ArrowRight size={17} />
              </Link>
              <Link href={secondaryLink} className="inline-flex items-center justify-center rounded-[4px] border border-white/35 px-7 py-4 text-sm font-black text-white transition hover:border-white hover:bg-white/10">
                {secondaryButton}
              </Link>
            </div>
          </div>
          <div className="relative hidden h-[520px] lg:block">
            <div className="absolute right-0 top-8 h-[440px] w-[82%] overflow-hidden rounded-t-[220px] rounded-br-[12px] border-[10px] border-white/10">
              <img
                src={heroImage}
                alt={heroImageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/55 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 w-[230px] border-l-4 border-[#d4af37] bg-[#f8f6ee] p-6 text-[#18372b]">
              <p className="text-xs font-black uppercase tracking-[.16em] text-[#0b5d3b]">Our approach</p>
              <p className="mt-3 text-sm leading-6">Community knowledge leads. Participation builds lasting ownership.</p>
            </div>
          </div>
        </div>
        <div className="woven-line opacity-90" />
      </section>

      <section className="bg-[#f8f6ee] py-20">
        <div className="content-shell grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">{welcomeEyebrow}</p>
            <h2 className="display-font mt-4 text-4xl leading-tight text-[#0b5d3b] sm:text-5xl">
              {welcomeTitle}
            </h2>
          </div>
          <div className="border-l-2 border-[#d4af37] pl-7 sm:pl-10">
            <p className="text-lg leading-8 text-[#345244]">
              {welcomeText}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="content-shell">
          <div className="grid gap-5 lg:grid-cols-12">
            <article className="image-zoom group relative min-h-[360px] overflow-hidden rounded-[6px] lg:col-span-5">
              <img src="/images/youth-learning.jpg" alt="Illustrative young adults taking part in a digital learning session" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/85 via-[#063d28]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 max-w-[360px] p-7 text-white">
                <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4af37]">Youth pathways</p>
                <h3 className="mt-3 text-2xl font-black">Skills for confident futures</h3>
              </div>
            </article>
            <article className="image-zoom group relative min-h-[360px] overflow-hidden rounded-[6px] lg:col-span-4">
              <img src="/images/women-enterprise.jpg" alt="Illustrative women collaborating in a modern workplace" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/85 via-[#063d28]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 max-w-[360px] p-7 text-white">
                <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4af37]">Women’s enterprise</p>
                <h3 className="mt-3 text-2xl font-black">Leadership shaped together</h3>
              </div>
            </article>
            <article className="image-zoom group relative min-h-[360px] overflow-hidden rounded-[6px] lg:col-span-3">
              <img src="/images/environment-action.jpg" alt="Illustrative hands caring for plant life" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/85 via-[#063d28]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 text-white">
                <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4af37]">Environment</p>
                <h3 className="mt-3 text-xl font-black">Act for tomorrow</h3>
              </div>
            </article>
          </div>
          <p className="mt-4 text-xs leading-5 text-[#718078]">Photography is illustrative and may not depict ROHO staff, projects or beneficiaries.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="content-shell">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">What we work towards</p>
              <h2 className="display-font mt-3 text-4xl text-[#0b5d3b] sm:text-5xl">Our focus areas</h2>
            </div>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-black text-[#0b5d3b]">
              Our story <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden border-y border-[#0b5d3b]/15 bg-[#0b5d3b]/15 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="group bg-white p-8 transition hover:bg-[#f8f6ee]">
                <div className="flex items-start justify-between">
                  <Icon size={30} strokeWidth={1.5} className="text-[#0b5d3b]" />
                  <span className="text-xs font-bold text-[#d4af37]">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-xl font-black text-[#18372b]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5c7067]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b5d3b] py-20 text-white">
        <div className="content-shell grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#d4af37]">{approachEyebrow}</p>
            <h2 className="display-font mt-4 max-w-[700px] text-4xl leading-tight sm:text-5xl">
              {approachTitle}
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link href="/get-involved" className="rounded-[4px] bg-white px-6 py-4 text-center text-sm font-black text-[#0b5d3b]">
              {approachSupport}
            </Link>
            <Link href="/contact" className="rounded-[4px] border border-white/35 px-6 py-4 text-center text-sm font-black text-white">
              {approachPartner}
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
