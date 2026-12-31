import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/scroll-reveal";
import { FAQAccordion } from "@/components/faq-accordion";
import { MapPin, Mail, Phone, Send, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  return (
    <SiteShell page="contact">
      <PageHero
        page="contact"
        eyebrow="Contact Us"
        title="Let’s begin a useful conversation."
        intro="ROHO welcomes enquiries about cultural programmes, volunteering, institutional partnerships and community initiatives."
      />

      <section className="content-shell grid gap-12 py-24 lg:grid-cols-[.7fr_1.3fr]">

        {/* Contact Info Sidebar */}
        <FadeIn direction="right">
          <div className="rounded-xl border border-[#0b5d3b]/15 bg-[#f8f6ee] dark:bg-[#093525] p-8 shadow-sm">
            <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
              ROHO Secretariat
            </span>
            <h2 className="display-font mt-2 text-2xl font-bold text-[#0b5d3b] dark:text-white">
              Official Details
            </h2>

            <div className="mt-8 space-y-6 text-sm text-[#5c7067] dark:text-[#b8cdc3]">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-[#0b5d3b] dark:text-[#d4af37] shrink-0 mt-1" />
                <div>
                  <strong className="block text-[#18372b] dark:text-white font-bold">Official Address</strong>
                  <p className="mt-1">Kigali, Rwanda (Full legal registration address to be confirmed upon final publication)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={20} className="text-[#0b5d3b] dark:text-[#d4af37] shrink-0 mt-1" />
                <div>
                  <strong className="block text-[#18372b] dark:text-white font-bold">Telephone</strong>
                  <p className="mt-1">Official contact phone to be confirmed</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={20} className="text-[#0b5d3b] dark:text-[#d4af37] shrink-0 mt-1" />
                <div>
                  <strong className="block text-[#18372b] dark:text-white font-bold">Email Enquiry</strong>
                  <p className="mt-1">info@roho.rw / enquiries@roho.rw</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0b5d3b]/15 dark:border-white/10 flex items-center gap-2 text-xs text-[#718078] dark:text-[#b8cdc3]">
              <ShieldCheck size={16} className="text-[#0b5d3b] dark:text-[#d4af37]" />
              <span>We handle all enquiries with strict data privacy and consent.</span>
            </div>
          </div>
        </FadeIn>

        {/* Interactive Form */}
        <FadeIn direction="left">
          <form action="/api/enquiries" method="post" className="grid gap-6 sm:grid-cols-2 rounded-xl border border-[#0b5d3b]/15 bg-white dark:bg-[#0d3a2b] p-8 sm:p-10 shadow-sm">

            <label className="text-sm font-bold text-[#18372b] dark:text-white">
              Full Name *
              <input
                required
                name="name"
                placeholder="e.g. Jean-Paul Kagabo"
                className="mt-2 h-12 w-full rounded-md border border-[#0b5d3b]/20 bg-white dark:bg-[#062c1e] dark:border-white/20 dark:text-white px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/40 transition-all"
              />
            </label>

            <label className="text-sm font-bold text-[#18372b] dark:text-white">
              Email Address *
              <input
                required
                type="email"
                name="email"
                placeholder="e.g. jean@example.com"
                className="mt-2 h-12 w-full rounded-md border border-[#0b5d3b]/20 bg-white dark:bg-[#062c1e] dark:border-white/20 dark:text-white px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/40 transition-all"
              />
            </label>

            <label className="text-sm font-bold text-[#18372b] dark:text-white">
              Telephone
              <input
                name="phone"
                placeholder="+250 788 000 000"
                className="mt-2 h-12 w-full rounded-md border border-[#0b5d3b]/20 bg-white dark:bg-[#062c1e] dark:border-white/20 dark:text-white px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/40 transition-all"
              />
            </label>

            <label className="text-sm font-bold text-[#18372b] dark:text-white">
              Organisation / Institution
              <input
                name="organisation"
                placeholder="Optional"
                className="mt-2 h-12 w-full rounded-md border border-[#0b5d3b]/20 bg-white dark:bg-[#062c1e] dark:border-white/20 dark:text-white px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/40 transition-all"
              />
            </label>

            <label className="text-sm font-bold text-[#18372b] dark:text-white sm:col-span-2">
              Reason for Contact *
              <select
                required
                name="reason"
                className="mt-2 h-12 w-full rounded-md border border-[#0b5d3b]/20 bg-white dark:bg-[#062c1e] dark:border-white/20 dark:text-white px-4 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/40 transition-all"
              >
                <option value="">Select a topic</option>
                <option>Programme information</option>
                <option>Volunteering & Mentorship</option>
                <option>Institutional Partnership</option>
                <option>Programme Support & Sponsorship</option>
                <option>General Enquiry</option>
              </select>
            </label>

            <label className="text-sm font-bold text-[#18372b] dark:text-white sm:col-span-2">
              Message *
              <textarea
                required
                name="message"
                rows={5}
                placeholder="How can ROHO assist or collaborate with you?"
                className="mt-2 w-full resize-y rounded-md border border-[#0b5d3b]/20 bg-white dark:bg-[#062c1e] dark:border-white/20 dark:text-white px-4 py-3 outline-none focus:border-[#0b5d3b] focus:ring-2 focus:ring-[#d4af37]/40 transition-all"
              />
            </label>

            <label className="flex items-start gap-3 text-xs leading-5 text-[#5c7067] dark:text-[#b8cdc3] sm:col-span-2">
              <input required type="checkbox" name="consent" className="mt-0.5 h-4 w-4 rounded accent-[#0b5d3b]" />
              I consent to Rock of Hope (ROHO) storing and processing this information to respond to my enquiry.
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2.5 h-12 rounded-md bg-[#0b5d3b] px-8 text-sm font-black text-white shadow-md hover:bg-[#063d28] hover:shadow-lg transition-all sm:col-span-2 sm:w-fit"
            >
              Send enquiry <Send size={16} />
            </button>
          </form>
        </FadeIn>

      </section>

      {/* FAQ Accordion Section */}
      <FAQAccordion />
    </SiteShell>
  );
}
