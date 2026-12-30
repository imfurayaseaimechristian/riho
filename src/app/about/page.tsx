import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { getContentBlock } from "@/lib/content";

export default async function AboutPage() {
  const communityImage = await getContentBlock("about", "about-community-image", "/images/women-enterprise.jpg");
  const communityAlt = await getContentBlock("about", "about-community-image-alt", "Illustrative community collaboration in a modern workplace");
  const vision = await getContentBlock("about", "vision", "A society that values its culture, people and natural resources.");
  const mission = await getContentBlock("about", "mission", "To preserve and promote cultural heritage, strengthen community participation, empower young people and women, and support inclusive development through education, training, exchange and community-led initiative.");
  const respect = await getContentBlock("about", "value-respect", "People, culture and community knowledge come first.");
  const participation = await getContentBlock("about", "value-participation", "Plan together and preserve local ownership.");
  const inclusion = await getContentBlock("about", "value-inclusion", "Protect dignity and equal opportunity for all.");
  const integrity = await getContentBlock("about", "value-integrity", "Act with transparency, accountability and care.");
  return (
    <SiteShell page="about">
      <PageHero page="about" eyebrow="About us" title="Heritage has a future when communities lead." intro="Rock of Hope (ROHO) is conceived as an independent public-benefit organisation centred on community development and cultural heritage in Rwanda." />
      <section className="content-shell pt-20">
        <div className="image-zoom relative min-h-[420px] overflow-hidden rounded-[6px]">
          <img src={communityImage} alt={communityAlt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#063d28]/75 via-[#063d28]/15 to-transparent" />
          <p className="absolute bottom-7 left-7 max-w-[420px] text-sm leading-6 text-white">
            Participation, learning and local ownership guide the ROHO programme approach.
          </p>
        </div>
        <p className="mt-3 text-xs text-[#718078]">Illustrative stock photography — not a verified ROHO activity.</p>
      </section>
      <section className="content-shell grid gap-12 py-20 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">Our vision</p>
          <h2 className="display-font mt-4 text-4xl text-[#0b5d3b]">{vision}</h2>
        </div>
        <div className="border-l-2 border-[#d4af37] pl-7 sm:pl-10">
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">Our mission</p>
          <p className="mt-4 text-xl leading-8 text-[#345244]">{mission}</p>
        </div>
      </section>
      <section className="bg-[#f8f6ee] py-20">
        <div className="content-shell">
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">What guides us</p>
          <h2 className="display-font mt-3 text-4xl text-[#0b5d3b] sm:text-5xl">Our values</h2>
          <div className="mt-10 grid gap-px border-y border-[#0b5d3b]/15 bg-[#0b5d3b]/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Respect", respect],
              ["Participation", participation],
              ["Inclusion", inclusion],
              ["Integrity", integrity],
            ].map(([title, text]) => (
              <article key={title} className="bg-[#f8f6ee] p-7">
                <h3 className="text-lg font-black text-[#18372b]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5c7067]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
