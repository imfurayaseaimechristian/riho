import Link from "next/link";
import { ArrowRight, HeartHandshake, Users, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/scroll-reveal";

export default function GetInvolvedPage() {
  return (
    <SiteShell page="get-involved">
      <PageHero
        page="get-involved"
        eyebrow="Get Involved"
        title="Your skills, partnership or support can help opportunity grow."
        intro="Find a considered way to contribute to heritage preservation, youth mentorship, women's empowerment and inclusive development."
      />

      {/* Visual Showcase Banner */}
      <section className="content-shell pt-16">
        <FadeIn direction="up">
          <div className="grid overflow-hidden rounded-xl shadow-xl md:grid-cols-[1.15fr_.85fr] border border-[#0b5d3b]/15">
            <div className="relative min-h-[360px] image-zoom">
              <img
                src="/images/women-enterprise.jpg"
                alt="Professional collaboration and skills sharing"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center bg-[#063d28] p-8 text-white sm:p-12">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[.2em] text-[#d4af37]">
                <Sparkles size={14} />
                Community Collaboration
              </span>
              <h2 className="display-font mt-4 text-3xl font-bold sm:text-4xl">
                Bring your skill. Build with purpose.
              </h2>
              <p className="serif-font mt-4 text-sm leading-7 text-white/80">
                Whether sharing expertise, partnering on institutional projects, or supporting artisan initiatives, every contribution strengthens local community ownership.
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#718078] dark:text-[#b8cdc3]">
            Documentary photography illustrating collaborative workplace context.
          </p>
        </FadeIn>
      </section>

      {/* Action Cards Grid */}
      <section className="content-shell grid gap-8 py-24 md:grid-cols-3">
        {[
          {
            title: "Volunteer",
            text: "Contribute time, professional skills, or educational mentorship. Specific roles and safeguarding arrangements are established for every initiative.",
            icon: Users,
          },
          {
            title: "Partner With Us",
            text: "Collaborate through institutions, cultural practice, schools, research, community conservation, or responsible tourism networks.",
            icon: HeartHandshake,
          },
          {
            title: "Support Programmes",
            text: "Explore ways to support heritage preservation, youth digital learning, women’s enterprise, and inclusion through verified channels.",
            icon: Sparkles,
          },
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <FadeIn key={card.title} delay={idx * 0.1} direction="up">
              <article className="flex flex-col justify-between h-full rounded-xl border border-[#0b5d3b]/15 bg-white dark:bg-[#0d3a2b] dark:border-white/10 p-8 shadow-sm hover:border-[#0b5d3b] hover:shadow-lg transition-all">
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#0b5d3b]/10 text-[#0b5d3b] dark:bg-white/10 dark:text-[#d4af37]">
                    <Icon size={24} />
                  </div>
                  <h2 className="display-font mt-6 text-2xl font-bold text-[#0b5d3b] dark:text-white">
                    {card.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#5c7067] dark:text-[#b8cdc3]">
                    {card.text}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-black text-[#0b5d3b] dark:text-[#d4af37] hover:underline"
                >
                  Start a conversation <ArrowRight size={16} />
                </Link>
              </article>
            </FadeIn>
          );
        })}
      </section>

    </SiteShell>
  );
}
