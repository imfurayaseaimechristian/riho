import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Heart, Eye, Users } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { getContentBlock } from "@/lib/content";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/scroll-reveal";
import { QuoteSlider } from "@/components/quote-slider";
import { ProcessStepper } from "@/components/process-stepper";
import { FAQAccordion } from "@/components/faq-accordion";

export default async function AboutPage() {
  const communityImage = await getContentBlock("about", "about-community-image", "/images/women-enterprise.jpg");
  const communityAlt = await getContentBlock("about", "about-community-image-alt", "Community collaboration and skills empowerment in Rwanda");
  const vision = await getContentBlock("about", "vision", "A society that values its culture, people and natural resources.");
  const mission = await getContentBlock("about", "mission", "To preserve and promote cultural heritage, strengthen community participation, empower young people and women, and support inclusive development through education, training, exchange and community-led initiative.");
  const respect = await getContentBlock("about", "value-respect", "People, culture and community knowledge come first.");
  const participation = await getContentBlock("about", "value-participation", "Plan together and preserve local ownership.");
  const inclusion = await getContentBlock("about", "value-inclusion", "Protect dignity and equal opportunity for all.");
  const integrity = await getContentBlock("about", "value-integrity", "Act with transparency, accountability and care.");

  const values = [
    { title: "Respect", text: respect, icon: Heart },
    { title: "Participation", text: participation, icon: Users },
    { title: "Inclusion", text: inclusion, icon: Eye },
    { title: "Integrity", text: integrity, icon: Shield },
  ];

  return (
    <SiteShell page="about">
      <PageHero
        page="about"
        eyebrow="About Rock of Hope"
        title="Heritage has a future when communities lead."
        intro="Rock of Hope (ROHO) is an independent public-benefit organisation centred on community development, skills acquisition and cultural heritage in Rwanda."
      />

      {/* Hero Documentary Image Showcase */}
      <section className="content-shell pt-16">
        <FadeIn direction="up">
          <div className="image-zoom relative min-h-[460px] overflow-hidden rounded-xl border border-[#0b5d3b]/15 shadow-xl">
            <img src={communityImage} alt={communityAlt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#063d28]/85 via-[#063d28]/30 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 max-w-lg text-white">
              <span className="rounded-full bg-[#d4af37] px-3.5 py-1 text-xs font-black text-[#063d28]">
                ROHO Operational Strategy
              </span>
              <p className="serif-font mt-3 text-lg leading-7 text-white/90">
                Participation, practical learning and genuine local ownership guide every initiative undertaken by ROHO.
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#718078] dark:text-[#b8cdc3]">
            Documentary photography depicting Rwandan community development context.
          </p>
        </FadeIn>
      </section>

      {/* Vision & Mission Grid */}
      <section className="content-shell py-24">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <FadeIn direction="right">
            <div>
              <span className="text-xs font-black uppercase tracking-[.2em] text-[#0b5d3b]">
                Our Vision
              </span>
              <h2 className="display-font mt-4 text-4xl leading-tight text-[#0b5d3b] sm:text-5xl">
                {vision}
              </h2>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="border-l-4 border-[#d4af37] bg-white dark:bg-[#093525] p-8 sm:p-10 rounded-r-xl shadow-sm border border-[#0b5d3b]/10">
              <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
                Our Mission
              </span>
              <p className="serif-font mt-4 text-xl leading-8 text-[#345244] dark:text-[#edf4f0]">
                {mission}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-[#f8f6ee] py-24 dark:bg-[#08251a] transition-colors">
        <div className="content-shell">
          <FadeIn direction="up" className="mb-12">
            <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
              What Guides Us
            </span>
            <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
              Our Foundational Values
            </h2>
          </FadeIn>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, text, icon: Icon }, idx) => (
              <FadeIn key={title} delay={idx * 0.1} direction="up">
                <article className="group h-full rounded-xl border border-[#0b5d3b]/15 bg-white dark:bg-[#0d3a2b] dark:border-white/10 p-8 shadow-sm transition-all hover:border-[#0b5d3b] hover:shadow-md">
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#0b5d3b]/10 text-[#0b5d3b] group-hover:bg-[#0b5d3b] group-hover:text-white dark:bg-white/10 dark:text-[#d4af37] transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="display-font mt-6 text-xl font-bold text-[#18372b] dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5c7067] dark:text-[#b8cdc3]">
                    {text}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Process Stepper */}
      <ProcessStepper />

      {/* FAQ Accordion */}
      <FAQAccordion />

      {/* Quote & Ethics Section */}
      <QuoteSlider />

      {/* Call to Action */}
      <section className="bg-[#f8f6ee] py-20 dark:bg-[#062c1e]">
        <div className="content-shell text-center max-w-2xl mx-auto">
          <h2 className="display-font text-3xl font-bold text-[#0b5d3b] dark:text-white">
            Want to Collaborate with ROHO?
          </h2>
          <p className="mt-4 text-base text-[#5c7067] dark:text-[#b8cdc3]">
            We welcome partnerships with community leaders, cultural practitioners, institutions, and volunteers.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#0b5d3b] px-7 py-3.5 text-sm font-black text-white hover:bg-[#063d28] transition-colors"
            >
              Get in touch <ArrowRight size={16} />
            </Link>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#0b5d3b]/30 px-7 py-3.5 text-sm font-black text-[#0b5d3b] dark:text-white dark:border-white/30 hover:bg-[#f8f6ee] dark:hover:bg-white/10 transition-colors"
            >
              Explore programmes
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
