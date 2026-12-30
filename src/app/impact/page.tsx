import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";

const indicators = [
  ["Heritage", "Practitioners engaged, heritage activities documented and cultural programmes delivered."],
  ["Community tourism", "Community initiatives supported and local suppliers connected to responsible markets."],
  ["Youth", "Participants trained, programmes completed and pathways towards work or enterprise."],
  ["Women", "Women trained, enterprises supported and market-access outcomes."],
  ["Craft livelihoods", "Artisans supported, products developed and sales opportunities created."],
  ["Inclusion", "Accessible activities and meaningful participation by target groups."],
];

export default function ImpactPage() {
  return (
    <SiteShell page="impact">
      <PageHero page="impact" eyebrow="Our impact" title="Measure what matters. Learn, improve and report." intro="ROHO’s impact framework is designed around reliable programme records, transparent reporting and respectful community feedback." dark />
      <section className="content-shell py-20">
        <div className="rounded-[6px] border-l-4 border-[#d4af37] bg-[#f8f6ee] p-7 sm:p-9">
          <p className="text-sm leading-7 text-[#345244]">
            Programme results will be published only when supported by verified records. Until such evidence is available,
            the site describes goals and proposed indicators without presenting estimates as achievements.
          </p>
        </div>
        <div className="mt-12 grid gap-px border-y border-[#0b5d3b]/15 bg-[#0b5d3b]/15 sm:grid-cols-2 lg:grid-cols-3">
          {indicators.map(([title, text]) => (
            <article key={title} className="bg-white p-8">
              <h2 className="text-xl font-black text-[#0b5d3b]">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#5c7067]">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
