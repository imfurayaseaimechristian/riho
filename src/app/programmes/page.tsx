import { ArrowUpRight, Palette, Mountain, Users, HeartHandshake, Briefcase, Sprout, BookOpen, Eye } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { getContentBlock } from "@/lib/content";
import { ManagedProgrammeItem, ProgrammeCarousel } from "@/components/programme-carousel";
import { FadeIn } from "@/components/scroll-reveal";
import { prisma } from "@/lib/prisma";

export default async function ProgrammesPage() {
  const [programmeBlocks, managedProgrammes] = await Promise.all([
    Promise.all([
      getContentBlock("programmes", "programme-heritage", "Documenting and preserving oral histories, music, dance, clothing, crafts and intergenerational knowledge."),
      getContentBlock("programmes", "programme-tourism", "Training local guides, strengthening cooperatives and connecting responsible initiatives with markets."),
      getContentBlock("programmes", "programme-youth", "Supporting hospitality, craft, digital, fashion and entrepreneurship pathways."),
      getContentBlock("programmes", "programme-women", "Building technical, business, leadership and cooperative opportunities for women."),
      getContentBlock("programmes", "programme-craft", "Improving product quality, costing, packaging and responsible market access."),
      getContentBlock("programmes", "programme-environment", "Promoting conservation awareness, waste reduction and appropriate local action."),
      getContentBlock("programmes", "programme-education", "Creating school, university, workshop and international learning connections."),
      getContentBlock("programmes", "programme-inclusive", "Supporting accessible experiences and participation of persons with disabilities."),
    ]),
    prisma.programme.findMany({ where: { published: true }, orderBy: { order: "asc" } }).catch((error) => {
      console.error("Unable to load published programmes", error);
      return [];
    }),
  ]);

  const fallbackProgrammes = [
    { title: "Cultural Heritage Preservation", text: programmeBlocks[0], icon: Palette, category: "Heritage" },
    { title: "Community-Based Tourism", text: programmeBlocks[1], icon: Mountain, category: "Tourism" },
    { title: "Youth Skills & Employment", text: programmeBlocks[2], icon: Users, category: "Youth Pathways" },
    { title: "Women’s Economic Empowerment", text: programmeBlocks[3], icon: HeartHandshake, category: "Women & Enterprise" },
    { title: "Craft & Creative Livelihoods", text: programmeBlocks[4], icon: Briefcase, category: "Artisan Economy" },
    { title: "Environmental Responsibility", text: programmeBlocks[5], icon: Sprout, category: "Stewardship" },
    { title: "Cultural Education & Exchange", text: programmeBlocks[6], icon: BookOpen, category: "Learning" },
    { title: "Inclusive Tourism", text: programmeBlocks[7], icon: Eye, category: "Universal Access" },
  ];
  const programmeIcons = [Palette, Mountain, Users, HeartHandshake, Briefcase, Sprout, BookOpen, Eye];
  const editableProgrammes = managedProgrammes.length
    ? managedProgrammes.map((programme, index) => ({
      title: programme.title,
      text: programme.summary || programme.description,
      icon: programmeIcons[index % programmeIcons.length],
      category: "ROHO Programme",
    }))
    : fallbackProgrammes;
  const carouselItems: ManagedProgrammeItem[] = managedProgrammes.map((programme) => ({
    id: programme.slug,
    title: programme.title,
    category: "ROHO Programme",
    description: programme.summary,
    fullDetails: programme.description,
    image: programme.image || "/images/youth-learning.jpg",
    imageAlt: programme.title,
  }));

  return (
    <SiteShell page="programmes">
      <PageHero
        page="programmes"
        eyebrow="Our Programmes"
        title="Connected areas of practical, community-led work."
        intro="ROHO brings heritage, practical skills, women's enterprise, eco-stewardship and inclusion into one unified framework."
      />

      {/* Visual Feature Banners */}
      <section className="content-shell pt-16">
        <FadeIn direction="up">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["/images/youth-learning.jpg", "Youth & Digital Learning", "Practical skills and mentorship pathways"],
              ["/images/women-enterprise.jpg", "Women's Enterprise", "Cooperative leadership and market opportunity"],
              ["/images/environment-action.jpg", "Environmental Action", "Responsible community conservation"],
            ].map(([src, label, text]) => (
              <article key={label} className="group image-zoom relative min-h-[300px] overflow-hidden rounded-xl border border-[#0b5d3b]/15 shadow-md">
                <img
                  src={src}
                  alt={`Illustrative ${label} setting`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/90 via-[#063d28]/20 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <span className="text-xs font-black uppercase tracking-[.18em] text-[#d4af37]">
                    {label}
                  </span>
                  <p className="mt-2 text-lg font-bold">{text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#718078] dark:text-[#b8cdc3]">
            Documentary photography illustrating programme context.
          </p>
        </FadeIn>
      </section>

      {/* Interactive Programme Carousel */}
      <ProgrammeCarousel items={carouselItems} />

      {/* Comprehensive Programme Grid */}
      <section className="content-shell py-24">
        <FadeIn direction="up" className="mb-12">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
            Full Framework
          </span>
          <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
            Detailed Programme Areas
          </h2>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2">
          {editableProgrammes.map(({ title, text, icon: Icon, category }, index) => (
            <FadeIn key={title} delay={index * 0.05} direction="up">
              <article className="group relative flex flex-col justify-between h-full rounded-xl border border-[#0b5d3b]/15 bg-white dark:bg-[#0d3a2b] dark:border-white/10 p-8 shadow-sm hover:border-[#0b5d3b] hover:shadow-lg transition-all">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#0b5d3b]/10 text-[#0b5d3b] group-hover:bg-[#0b5d3b] group-hover:text-white dark:bg-white/10 dark:text-[#d4af37] transition-colors">
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-black text-[#d4af37]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="mt-6 block text-xs font-bold uppercase tracking-widest text-[#8b5e3c] dark:text-[#d4af37]">
                    {category}
                  </span>
                  <h3 className="display-font mt-2 text-2xl font-bold text-[#18372b] dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#5c7067] dark:text-[#b8cdc3]">
                    {text}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-[#0b5d3b]/10 dark:border-white/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0b5d3b] dark:text-[#6baf6b]">
                    ROHO Initiative
                  </span>
                  <ArrowUpRight size={18} className="text-[#0b5d3b] dark:text-[#d4af37] opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

    </SiteShell>
  );
}
