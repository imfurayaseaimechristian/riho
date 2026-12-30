import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { getContentBlock } from "@/lib/content";

const programmes = [
  ["Cultural Heritage Preservation", "Documenting and preserving oral histories, music, dance, clothing, crafts and intergenerational knowledge."],
  ["Community-Based Tourism", "Training local guides, strengthening cooperatives and connecting responsible initiatives with markets."],
  ["Youth Skills & Employment", "Supporting hospitality, craft, digital, fashion and entrepreneurship pathways."],
  ["Women’s Economic Empowerment", "Building technical, business, leadership and cooperative opportunities for women."],
  ["Craft & Creative Livelihoods", "Improving product quality, costing, packaging and responsible market access."],
  ["Environmental Responsibility", "Promoting conservation awareness, waste reduction and appropriate local action."],
  ["Cultural Education & Exchange", "Creating school, university, workshop and international learning connections."],
  ["Inclusive Tourism", "Supporting accessible experiences and participation of persons with disabilities."],
];

export default async function ProgrammesPage() {
  const programmeBlocks = await Promise.all([
    getContentBlock("programmes", "programme-heritage", "Documenting and preserving oral histories, music, dance, clothing, crafts and intergenerational knowledge."),
    getContentBlock("programmes", "programme-tourism", "Training local guides, strengthening cooperatives and connecting responsible initiatives with markets."),
    getContentBlock("programmes", "programme-youth", "Supporting hospitality, craft, digital, fashion and entrepreneurship pathways."),
    getContentBlock("programmes", "programme-women", "Building technical, business, leadership and cooperative opportunities for women."),
    getContentBlock("programmes", "programme-craft", "Improving product quality, costing, packaging and responsible market access."),
    getContentBlock("programmes", "programme-environment", "Promoting conservation awareness, waste reduction and appropriate local action."),
    getContentBlock("programmes", "programme-education", "Creating school, university, workshop and international learning connections."),
    getContentBlock("programmes", "programme-inclusive", "Supporting accessible experiences and participation of persons with disabilities."),
  ]);
  const editableProgrammes = [
    ["Cultural Heritage Preservation", programmeBlocks[0]],
    ["Community-Based Tourism", programmeBlocks[1]],
    ["Youth Skills & Employment", programmeBlocks[2]],
    ["Women’s Economic Empowerment", programmeBlocks[3]],
    ["Craft & Creative Livelihoods", programmeBlocks[4]],
    ["Environmental Responsibility", programmeBlocks[5]],
    ["Cultural Education & Exchange", programmeBlocks[6]],
    ["Inclusive Tourism", programmeBlocks[7]],
  ];
  return (
    <SiteShell page="programmes">
      <PageHero page="programmes" eyebrow="Our programmes" title="Connected areas of practical, community-led work." intro="ROHO brings heritage, skills, enterprise, environment and inclusion into one programme framework." />
      <section className="content-shell grid gap-5 pt-16 md:grid-cols-3">
        {[
          ["/images/youth-learning.jpg", "Learning", "Practical skills and mentorship"],
          ["/images/women-enterprise.jpg", "Enterprise", "Leadership and market opportunity"],
          ["/images/environment-action.jpg", "Environment", "Responsible community action"],
        ].map(([src, label, text]) => (
          <article key={label} className="group relative min-h-[280px] overflow-hidden rounded-[6px]">
            <img src={src} alt={`Illustrative ${label.toLowerCase()} programme setting`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 p-7 text-white">
              <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4af37]">{label}</p>
              <p className="mt-2 text-lg font-bold">{text}</p>
            </div>
          </article>
        ))}
      </section>
      <p className="content-shell mt-3 text-xs text-[#718078]">Illustrative photography — not evidence of verified ROHO projects.</p>
      <section className="content-shell py-20">
        <div className="grid gap-px overflow-hidden border-y border-[#0b5d3b]/15 bg-[#0b5d3b]/15 md:grid-cols-2">
          {editableProgrammes.map(([title, text], index) => (
            <article key={title} className="group min-h-[250px] bg-white p-8 transition hover:bg-[#f8f6ee] sm:p-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#d4af37]">{String(index + 1).padStart(2, "0")}</span>
                <ArrowUpRight size={20} className="text-[#0b5d3b] opacity-40 transition group-hover:opacity-100" />
              </div>
              <h2 className="mt-10 text-2xl font-black text-[#18372b]">{title}</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#5c7067]">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
