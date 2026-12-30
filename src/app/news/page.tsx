import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";

export default function NewsPage() {
  return (
    <SiteShell page="news">
      <PageHero page="news" eyebrow="News & stories" title="Learning from communities. Sharing verified progress." intro="Updates, community voices and cultural stories will be published respectfully, accurately and with informed consent." />
      <section className="content-shell py-20">
        <div className="grid border-y border-[#0b5d3b]/15 md:grid-cols-[.9fr_1.1fr]">
          <div className="aspect-[4/3] bg-[#0b5d3b]">
            <img src="/images/youth-learning.jpg" alt="Illustrative young adults participating in a learning session" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center bg-[#f8f6ee] p-8 sm:p-12">
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">From the programme desk</p>
            <h2 className="display-font mt-4 text-4xl text-[#0b5d3b]">A space for stories shaped with care.</h2>
            <p className="mt-5 leading-7 text-[#5c7067]">Programme updates and community stories will appear here when they are verified and approved for publication.</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
