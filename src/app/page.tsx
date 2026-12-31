import Link from "next/link";
import { ArrowRight, HeartHandshake, Mountain, Palette, Sprout, Users, Shield, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { getContentBlock } from "@/lib/content";
import { AnimatedHeroSlider, HeroSlideData } from "@/components/animated-hero-slider";
import { ProgrammeCarousel } from "@/components/programme-carousel";
import { ImpactCounterSection } from "@/components/impact-counter";
import { PhotoGalleryModal } from "@/components/photo-gallery-modal";
import { QuoteSlider } from "@/components/quote-slider";
import { ProcessStepper } from "@/components/process-stepper";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/scroll-reveal";

export default async function Home() {
  const heroEyebrow = await getContentBlock("home", "hero-eyebrow", "Rwanda · Community-led futures");
  const heroTitle = await getContentBlock("home", "hero-title", "Preserving heritage.");
  const heroHighlight = await getContentBlock("home", "hero-highlight", "Empowering communities.");
  const heroTitleEnd = await getContentBlock("home", "hero-title-end", "Building hope.");
  const heroIntro = await getContentBlock("home", "hero-intro", "Rock of Hope (ROHO) is an independent public-benefit organisation in Rwanda working to preserve cultural heritage, strengthen community participation, empower young people and women, and advance inclusive development.");
  const heroImage = await getContentBlock("home", "hero-image", "/images/kigali-hero.jpg");

  const primaryButton = await getContentBlock("home", "hero-primary-button", "Explore our programmes");
  const primaryLink = await getContentBlock("home", "hero-primary-link", "/programmes");
  const secondaryButton = await getContentBlock("home", "hero-secondary-button", "Get involved");
  const secondaryLink = await getContentBlock("home", "hero-secondary-link", "/get-involved");

  const welcomeEyebrow = await getContentBlock("home", "welcome-eyebrow", "Welcome to ROHO");
  const welcomeTitle = await getContentBlock("home", "welcome-title", "Culture is a living foundation, not a relic of the past.");
  const welcomeText = await getContentBlock("home", "welcome-text", "Culture, knowledge, creativity and natural resources are vital foundations for strong, resilient communities. ROHO connects these assets with practical learning, mentorship and sustainable enterprise for young people, women, artisans, cultural practitioners and local communities.");

  const approachEyebrow = await getContentBlock("home", "approach-eyebrow", "A community-centred approach");
  const approachTitle = await getContentBlock("home", "approach-title", "Lasting change begins with listening and local ownership.");

  const customSlides: HeroSlideData[] = [
    {
      id: "slide-1",
      eyebrow: heroEyebrow,
      titleLead: heroTitle,
      titleHighlight: heroHighlight,
      titleEnd: heroTitleEnd,
      intro: heroIntro,
      image: heroImage,
      imageAlt: "Kigali cityscape and natural hills in modern Rwanda",
      badge: "Forward-Looking Rwanda",
      primaryButtonText: primaryButton,
      primaryButtonLink: primaryLink,
      secondaryButtonText: secondaryButton,
      secondaryButtonLink: secondaryLink,
    },
    {
      id: "slide-2",
      eyebrow: "Youth Pathways & Employability",
      titleLead: "Practical skills.",
      titleHighlight: "Entrepreneurial routes.",
      titleEnd: "Confident futures.",
      intro: "Equipping young adults and creative artisans with digital skills, hospitality excellence, and mentorship pathways towards dignified work.",
      image: "/images/youth-learning.jpg",
      imageAlt: "Young Rwandan adults in a digital skills training session",
      badge: "Youth & Digital Learning",
      primaryButtonText: "Explore youth programmes",
      primaryButtonLink: "/programmes",
      secondaryButtonText: "Partner with us",
      secondaryButtonLink: "/contact",
    },
    {
      id: "slide-3",
      eyebrow: "Women's Economic Empowerment",
      titleLead: "Shaping leadership.",
      titleHighlight: "Strengthening cooperatives.",
      titleEnd: "Creating equality.",
      intro: "Advancing technical, business, and leadership capabilities for women-led enterprises and local artisan cooperatives.",
      image: "/images/women-enterprise.jpg",
      imageAlt: "Rwandan women business leaders collaborating",
      badge: "Cooperative Leadership",
      primaryButtonText: "Women's initiatives",
      primaryButtonLink: "/programmes",
      secondaryButtonText: "About ROHO",
      secondaryButtonLink: "/about",
    },
    {
      id: "slide-4",
      eyebrow: "Environmental Stewardship",
      titleLead: "Protecting nature.",
      titleHighlight: "Nurturing landscapes.",
      titleEnd: "Sustaining life.",
      intro: "Promoting community conservation awareness, waste reduction, and responsible eco-tourism initiatives for future generations.",
      image: "/images/nature-landscape.jpg",
      imageAlt: "Lush green natural landscape in Rwanda",
      badge: "Eco Conservation",
      primaryButtonText: "Environmental action",
      primaryButtonLink: "/programmes",
      secondaryButtonText: "Our impact",
      secondaryButtonLink: "/impact",
    },
  ];

  return (
    <SiteShell page="home">

      {/* Interactive Hero Slider with Animated Slides */}
      <AnimatedHeroSlider slides={customSlides} />

      {/* Welcome Statement Section */}
      <section className="relative bg-[#f8f6ee] py-24 dark:bg-[#092d21] transition-colors">
        <div className="content-shell">
          <FadeIn direction="up">
            <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
              <div>
                <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
                  {welcomeEyebrow}
                </span>
                <h2 className="display-font mt-4 text-4xl leading-tight text-[#0b5d3b] dark:text-[#6baf6b] sm:text-5xl">
                  {welcomeTitle}
                </h2>
              </div>
              <div className="border-l-4 border-[#d4af37] pl-7 sm:pl-10">
                <p className="serif-font text-xl leading-9 text-[#345244] dark:text-[#d8e5dd]">
                  {welcomeText}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Interactive Programme Carousel */}
      <ProgrammeCarousel />

      {/* Visual Feature Cards with Hover Effects */}
      <section className="bg-[#f8f6ee] py-24 dark:bg-[#08251a]">
        <div className="content-shell">
          <FadeIn direction="up" className="mb-12">
            <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
              Pillars of Action
            </span>
            <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
              Connected Paths of Opportunity
            </h2>
          </FadeIn>

          <div className="grid gap-6 lg:grid-cols-12">

            {/* Card 1: Youth Pathways */}
            <article className="image-zoom group relative min-h-[400px] overflow-hidden rounded-xl lg:col-span-5 shadow-lg border border-[#0b5d3b]/15">
              <img
                src="/images/youth-learning.jpg"
                alt="Young adults taking part in a digital learning session"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/90 via-[#063d28]/30 to-transparent transition-opacity group-hover:from-[#063d28]/95" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="inline-block rounded-full bg-[#d4af37] px-3 py-1 text-xs font-black text-[#063d28]">
                  Youth Pathways
                </span>
                <h3 className="display-font mt-3 text-2xl font-black">
                  Practical Skills & Employability
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  Building digital, technical and creative capabilities for confident self-employment.
                </p>
                <Link
                  href="/programmes#youth"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-black text-[#d4af37] hover:underline"
                >
                  Explore pathway details <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            {/* Card 2: Women's Enterprise */}
            <article className="image-zoom group relative min-h-[400px] overflow-hidden rounded-xl lg:col-span-4 shadow-lg border border-[#0b5d3b]/15">
              <img
                src="/images/women-enterprise.jpg"
                alt="Women collaborating in a modern workplace"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/90 via-[#063d28]/30 to-transparent transition-opacity group-hover:from-[#063d28]/95" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="inline-block rounded-full bg-[#d4af37] px-3 py-1 text-xs font-black text-[#063d28]">
                  Women's Enterprise
                </span>
                <h3 className="display-font mt-3 text-2xl font-black">
                  Cooperative Leadership
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  Advancing business governance, market access, and economic decision-making.
                </p>
                <Link
                  href="/programmes#women"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-black text-[#d4af37] hover:underline"
                >
                  Explore women's initiatives <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            {/* Card 3: Environment */}
            <article className="image-zoom group relative min-h-[400px] overflow-hidden rounded-xl lg:col-span-3 shadow-lg border border-[#0b5d3b]/15">
              <img
                src="/images/environment-action.jpg"
                alt="Hands caring for plant life and environment"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/90 via-[#063d28]/30 to-transparent transition-opacity group-hover:from-[#063d28]/95" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="inline-block rounded-full bg-[#d4af37] px-3 py-1 text-xs font-black text-[#063d28]">
                  Eco Stewardship
                </span>
                <h3 className="display-font mt-3 text-xl font-black">
                  Environmental Action
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/80">
                  Preserving natural resources and promoting community conservation.
                </p>
                <Link
                  href="/programmes#environment"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-black text-[#d4af37] hover:underline"
                >
                  View action <ArrowRight size={14} />
                </Link>
              </div>
            </article>

          </div>

          <p className="mt-4 text-xs leading-5 text-[#718078] dark:text-[#b8cdc3]">
            Photography is illustrative documentary style — focused on modern Rwandan contexts.
          </p>
        </div>
      </section>

      {/* Principled Impact Indicators Grid */}
      <ImpactCounterSection />

      {/* 4-Step Community Process Stepper */}
      <ProcessStepper />

      {/* Documentary Photo Gallery Showcase Modal */}
      <PhotoGalleryModal />

      {/* Community Quote & Principles Slider */}
      <QuoteSlider />

      {/* Closing Call to Action Banner */}
      <section className="relative overflow-hidden bg-[#0b5d3b] py-24 text-white">
        <div className="absolute inset-0 opacity-15 soft-pattern pointer-events-none" />

        <div className="content-shell relative z-10 grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <FadeIn direction="right">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#d4af37]/20 px-4 py-1 text-xs font-black uppercase tracking-[.2em] text-[#d4af37] border border-[#d4af37]/30">
                <Sparkles size={13} />
                {approachEyebrow}
              </span>
              <h2 className="display-font mt-4 max-w-[700px] text-4xl leading-tight font-normal sm:text-5xl">
                {approachTitle}
              </h2>
              <p className="serif-font mt-4 text-lg text-white/80">
                Be part of building opportunities that respect cultural heritage, uphold dignity, and strengthen communities across Rwanda.
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <Link
                href="/get-involved"
                className="rounded-[4px] bg-[#d4af37] px-8 py-4 text-center text-sm font-black text-[#063d28] shadow-lg hover:bg-[#e2c45a] hover:shadow-xl transition-all"
              >
                Support our work
              </Link>
              <Link
                href="/contact"
                className="rounded-[4px] border border-white/40 px-8 py-4 text-center text-sm font-black text-white hover:border-white hover:bg-white/10 transition-all"
              >
                Become a partner
              </Link>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-0 left-0 right-0 woven-line opacity-90" />
      </section>

    </SiteShell>
  );
}
