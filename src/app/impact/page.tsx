import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { ImpactCounterSection } from "@/components/impact-counter";
import { QuoteSlider } from "@/components/quote-slider";
import { FadeIn } from "@/components/scroll-reveal";
import { ShieldCheck, Info } from "lucide-react";

export default function ImpactPage() {
  return (
    <SiteShell page="impact">
      <PageHero
        page="impact"
        eyebrow="Our Impact"
        title="Measure what matters. Learn, improve and report."
        intro="ROHO’s impact framework is built upon reliable programme records, transparent reporting and respectful community feedback."
        dark
      />

      {/* Principled Reporting Banner */}
      <section className="content-shell py-16">
        <FadeIn direction="up">
          <div className="rounded-xl border-l-4 border-[#d4af37] bg-[#f8f6ee] dark:bg-[#093525] p-8 sm:p-10 shadow-sm border border-[#0b5d3b]/10">
            <div className="flex items-start gap-4">
              <ShieldCheck size={28} className="text-[#0b5d3b] dark:text-[#d4af37] shrink-0 mt-1" />
              <div>
                <h3 className="display-font text-xl font-bold text-[#0b5d3b] dark:text-white">
                  Evidence-First Reporting Policy
                </h3>
                <p className="serif-font mt-2 text-base leading-7 text-[#345244] dark:text-[#edf4f0]">
                  Programme results will be published publicly only when supported by verified records. Until such evidence is verified,
                  the website describes goals, methodology, and proposed indicators without presenting estimates as finished achievements.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Key Impact Counter & Indicators */}
      <ImpactCounterSection />

      {/* Community Quotes */}
      <QuoteSlider />

    </SiteShell>
  );
}
