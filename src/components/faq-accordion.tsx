"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is Rock of Hope (ROHO)'s mission and positioning in Rwanda?",
    answer: "Rock of Hope (ROHO) is conceived as an independent, community-centred public-benefit non-profit initiative in Rwanda. Its mission is to preserve cultural heritage, strengthen community participation, empower young people and women, and support inclusive, sustainable development through education, skills, and creative livelihoods.",
  },
  {
    id: "faq-2",
    question: "How are ROHO programmes shaped with local communities?",
    answer: "ROHO operates on a community-centred framework. Programmes are co-designed alongside local elders, cultural practitioners, artisans, women leaders, and young adults. Informed consent, fair recognition of practitioners, and local ownership guide every initiative before implementation.",
  },
  {
    id: "faq-3",
    question: "How does ROHO ensure authenticity in photography and public reporting?",
    answer: "ROHO adheres to an evidence-first disclosure policy. All published photos carry descriptive captions clarifying whether they are modern documentary context or original ROHO field imagery. Public achievements and numbers are reported only when backed by verified records.",
  },
  {
    id: "faq-4",
    question: "How can institutions, volunteers, or partners collaborate with ROHO?",
    answer: "ROHO welcomes partnerships with schools, universities, cultural institutions, community tourism networks, and individual volunteers. You can submit an enquiry via our Contact page specifying your skills, proposed institutional collaboration, or area of interest.",
  },
  {
    id: "faq-5",
    question: "What is the policy regarding donations and programme support?",
    answer: "In alignment with official NGO publication guidelines, donation channels will be made active only after legal registration, approved governance structures, and verified banking arrangements are completed. We invite potential supporters to register interest directly via our Contact page.",
  },
];

export function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-white py-24 dark:bg-[#062c1e] transition-colors">
      <div className="content-shell max-w-4xl">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#0b5d3b]/10 text-[#0b5d3b] dark:bg-white/10 dark:text-[#d4af37] mb-4">
            <HelpCircle size={24} />
          </div>
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
            Frequently Asked Questions
          </span>
          <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
            Resolving Real Questions
          </h2>
          <p className="mt-3 text-base text-[#5c7067] dark:text-[#b8cdc3]">
            Transparent answers regarding ROHO's legal governance, programme strategy, and partnership arrangements.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-[#0b5d3b]/15 bg-[#f8f6ee] dark:bg-[#093525] dark:border-white/10 overflow-hidden shadow-sm transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  <span className="display-font text-lg font-bold text-[#18372b] dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform ${
                      isOpen
                        ? "bg-[#0b5d3b] text-white dark:bg-[#d4af37] dark:text-[#063d28] rotate-180"
                        : "bg-[#0b5d3b]/10 text-[#0b5d3b] dark:bg-white/10 dark:text-white"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-[#0b5d3b]/10 dark:border-white/10">
                        <p className="serif-font text-base leading-7 text-[#345244] dark:text-[#edf4f0]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
