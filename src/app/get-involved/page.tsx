import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";

export default function GetInvolvedPage() {
  return (
    <SiteShell page="get-involved">
      <PageHero page="get-involved" eyebrow="Get involved" title="Your skills, partnership or support can help opportunity grow." intro="Find a considered way to contribute to heritage preservation, community learning and inclusive development." />
      <section className="content-shell pt-16">
        <div className="grid overflow-hidden rounded-[6px] md:grid-cols-[1.15fr_.85fr]">
          <img src="/images/women-enterprise.jpg" alt="Illustrative professional collaboration" className="h-[360px] w-full object-cover" />
          <div className="flex flex-col justify-center bg-[#063d28] p-8 text-white sm:p-10">
            <p className="text-xs font-black uppercase tracking-[.16em] text-[#d4af37]">Take part</p>
            <h2 className="display-font mt-4 text-3xl sm:text-4xl">Bring your skill. Build with purpose.</h2>
          </div>
        </div>
        <p className="mt-3 text-xs text-[#718078]">Illustrative stock photography.</p>
      </section>
      <section className="content-shell grid gap-px py-20 md:grid-cols-3">
        {[
          ["Volunteer", "Contribute time, knowledge or professional skills. Specific roles and safeguarding arrangements will be confirmed for each opportunity."],
          ["Partner with us", "Collaborate through institutions, cultural practice, education, community development, conservation or responsible tourism."],
          ["Support programmes", "Explore ways to support heritage, skills, women’s empowerment, creative livelihoods and inclusion through verified channels."],
        ].map(([title, text]) => (
          <article key={title} className="border border-[#0b5d3b]/15 p-8 sm:p-10">
            <h2 className="display-font text-3xl text-[#0b5d3b]">{title}</h2>
            <p className="mt-5 text-sm leading-7 text-[#5c7067]">{text}</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-black text-[#0b5d3b]">
              Start a conversation <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
