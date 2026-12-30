import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";

export default function PrivacyPage() {
  return (
    <SiteShell page="privacy">
      <PageHero page="privacy" eyebrow="Privacy" title="How personal information should be handled." intro="This draft notice should be reviewed and approved before publication. ROHO will collect personal information only for stated purposes." />
      <section className="content-shell max-w-[760px] py-20">
        <h2 className="text-2xl font-black text-[#0b5d3b]">Contact information</h2>
        <p className="mt-4 leading-8 text-[#5c7067]">Information submitted through the website should be used only to respond to enquiries and managed according to approved privacy and data-retention practices.</p>
      </section>
    </SiteShell>
  );
}
