import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/scroll-reveal";
import { Sparkles, Calendar, User, ArrowRight } from "lucide-react";

export default function NewsPage() {
  const stories = [
    {
      title: "Preserving Oral Archives & Intergenerational Heritage",
      category: "Cultural Heritage",
      date: "Upcoming Release",
      summary: "Documenting traditional music, dance, storytelling, and artisan knowledge directly with community elders in Rwanda.",
      image: "/images/youth-learning.jpg",
    },
    {
      title: "Building Practical Employability & Digital Skills for Youth",
      category: "Youth Pathways",
      date: "Programme Update",
      summary: "Connecting young professionals and creative artisans with hands-on digital tools and vocational mentorship.",
      image: "/images/kigali-hero.jpg",
    },
    {
      title: "Women Artisan Cooperatives & Ethical Market Access",
      category: "Women's Enterprise",
      date: "Community Story",
      summary: "Empowering women leaders with business management, financial literacy, and quality standards for handcrafted products.",
      image: "/images/women-enterprise.jpg",
    },
  ];

  return (
    <SiteShell page="news">
      <PageHero
        page="news"
        eyebrow="News & Stories"
        title="Learning from communities. Sharing verified progress."
        intro="Updates, community voices and cultural stories will be published respectfully, accurately and with informed consent."
      />

      {/* Featured Story Banner */}
      <section className="content-shell py-16">
        <FadeIn direction="up">
          <div className="grid border border-[#0b5d3b]/15 rounded-xl overflow-hidden shadow-lg md:grid-cols-[.9fr_1.1fr]">
            <div className="aspect-[4/3] bg-[#0b5d3b] image-zoom">
              <img
                src="/images/youth-learning.jpg"
                alt="Young adults participating in a learning session"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center bg-[#f8f6ee] dark:bg-[#093525] p-8 sm:p-12">
              <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
                From the programme desk
              </span>
              <h2 className="display-font mt-4 text-3xl font-bold text-[#0b5d3b] dark:text-white sm:text-4xl">
                A space for stories shaped with care and dignity.
              </h2>
              <p className="serif-font mt-4 text-base leading-7 text-[#5c7067] dark:text-[#b8cdc3]">
                Programme updates, educational reflections, and authentic community voices will appear here as ROHO initiatives develop across Rwanda.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Stories Grid */}
      <section className="content-shell pb-24">
        <FadeIn direction="up" className="mb-10">
          <h2 className="display-font text-3xl font-bold text-[#0b5d3b] dark:text-white">
            Upcoming Publications & Field Notes
          </h2>
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3">
          {stories.map((story, idx) => (
            <FadeIn key={story.title} delay={idx * 0.1} direction="up">
              <article className="group flex flex-col justify-between h-full rounded-xl border border-[#0b5d3b]/15 bg-white dark:bg-[#0d3a2b] dark:border-white/10 overflow-hidden shadow-sm hover:shadow-lg transition-all">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden image-zoom">
                    <img src={story.image} alt={story.title} className="h-full w-full object-cover" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#063d28]/90 backdrop-blur px-3 py-1 text-[11px] font-bold text-[#d4af37]">
                      {story.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#718078] dark:text-[#b8cdc3] mb-2">
                      <Calendar size={13} />
                      <span>{story.date}</span>
                    </div>
                    <h3 className="display-font text-xl font-bold text-[#18372b] dark:text-white group-hover:text-[#0b5d3b] dark:group-hover:text-[#d4af37] transition-colors">
                      {story.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#5c7067] dark:text-[#b8cdc3]">
                      {story.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <span className="inline-flex items-center gap-2 text-xs font-black text-[#0b5d3b] dark:text-[#d4af37]">
                    Read story update <ArrowRight size={14} />
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

    </SiteShell>
  );
}
