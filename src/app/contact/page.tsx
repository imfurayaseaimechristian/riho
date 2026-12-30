import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";

export default function ContactPage() {
  return (
    <SiteShell page="contact">
      <PageHero page="contact" eyebrow="Contact" title="Let’s begin a useful conversation." intro="ROHO welcomes enquiries about programmes, volunteering, partnerships and community initiatives." />
      <section className="content-shell grid gap-12 py-20 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#8b5e3c]">Before launch</p>
          <div className="mt-5 space-y-5 text-sm leading-7 text-[#5c7067]">
            <p><strong className="text-[#18372b]">Official address</strong><br />To be confirmed</p>
            <p><strong className="text-[#18372b]">Telephone</strong><br />To be confirmed</p>
            <p><strong className="text-[#18372b]">Email</strong><br />To be confirmed</p>
          </div>
        </div>
        <form action="/api/enquiries" method="post" className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-[#18372b]">Full name *
            <input required name="name" className="mt-2 h-12 w-full rounded-[4px] border border-[#0b5d3b]/20 px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/30" />
          </label>
          <label className="text-sm font-bold text-[#18372b]">Email address *
            <input required type="email" name="email" className="mt-2 h-12 w-full rounded-[4px] border border-[#0b5d3b]/20 px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/30" />
          </label>
          <label className="text-sm font-bold text-[#18372b]">Telephone
            <input name="phone" className="mt-2 h-12 w-full rounded-[4px] border border-[#0b5d3b]/20 px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/30" />
          </label>
          <label className="text-sm font-bold text-[#18372b]">Organisation
            <input name="organisation" className="mt-2 h-12 w-full rounded-[4px] border border-[#0b5d3b]/20 px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/30" />
          </label>
          <label className="text-sm font-bold text-[#18372b] sm:col-span-2">Reason for contact *
            <select required name="reason" className="mt-2 h-12 w-full rounded-[4px] border border-[#0b5d3b]/20 bg-white px-4 outline-none focus:border-[#0b5d3b]">
              <option value="">Select a topic</option>
              <option>Programme information</option>
              <option>Volunteering</option>
              <option>Partnership</option>
              <option>Programme support</option>
              <option>General enquiry</option>
            </select>
          </label>
          <label className="text-sm font-bold text-[#18372b] sm:col-span-2">Message *
            <textarea required name="message" rows={6} className="mt-2 w-full resize-y rounded-[4px] border border-[#0b5d3b]/20 px-4 py-3 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/30" />
          </label>
          <label className="flex gap-3 text-sm leading-6 text-[#5c7067] sm:col-span-2">
            <input required type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[#0b5d3b]" />
            I consent to ROHO using this information to respond to my enquiry.
          </label>
          <button type="submit" className="h-12 rounded-[4px] bg-[#0b5d3b] px-7 text-sm font-black text-white transition hover:bg-[#063d28] sm:col-span-2 sm:w-fit">
            Send enquiry
          </button>
        </form>
      </section>
    </SiteShell>
  );
}
