"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface QuoteItem {
  id: string;
  quote: string;
  speaker: string;
  role: string;
  topic: string;
}

const quotes: QuoteItem[] = [
  {
    id: "quote-1",
    quote: "Culture, knowledge, creativity and natural resources are important foundations for strong communities. ROHO works to ensure that these assets are valued, protected and connected to opportunities.",
    speaker: "ROHO Operational Principle",
    role: "Community-Centred Framework",
    topic: "Core Philosophy",
  },
  {
    id: "quote-2",
    quote: "We believe programmes should be shaped with the people they are intended to serve. Informed consent, fair recognition of practitioners, and community participation build lasting ownership.",
    speaker: "ROHO Governance & Ethics",
    role: "Public-Benefit Direction",
    topic: "Local Participation",
  },
  {
    id: "quote-3",
    quote: "Heritage has a future when young people find tangible dignity, pride, and economic pathways in their cultural traditions and modern skills.",
    speaker: "Youth & Heritage Focus",
    role: "Intergenerational Continuity",
    topic: "Youth Pathways",
  },
  {
    id: "quote-4",
    quote: "Empowering women with technical, business, and cooperative leadership tools creates a ripple effect of stability across entire local communities.",
    speaker: "Women's Empowerment Initiative",
    role: "Inclusive Development",
    topic: "Economic Equality",
  },
];

export function QuoteSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const prevQuote = () => setIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  const nextQuote = () => setIndex((prev) => (prev + 1) % quotes.length);

  const current = quotes[index];

  return (
    <section className="relative overflow-hidden bg-[#063d28] py-24 text-white">
      {/* Soft Woven Background Pattern */}
      <div className="absolute inset-0 opacity-15 soft-pattern pointer-events-none" />
      <div className="woven-pattern-bg absolute inset-0 opacity-25 pointer-events-none" />

      <div className="content-shell relative z-10 max-w-4xl mx-auto text-center">

        {/* Quote Icon */}
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/30 mb-8">
          <Quote size={28} />
        </div>

        {/* Animated Quote Slider */}
        <div className="min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-6"
            >
              <span className="inline-block rounded-full bg-[#d4af37]/15 px-4 py-1 text-xs font-black uppercase tracking-[.2em] text-[#d4af37] border border-[#d4af37]/30">
                {current.topic}
              </span>
              <p className="serif-font text-2xl sm:text-3xl lg:text-4xl leading-relaxed text-white font-normal italic max-w-3xl mx-auto">
                “{current.quote}”
              </p>
              <div>
                <p className="display-font text-base font-bold text-[#d4af37]">
                  {current.speaker}
                </p>
                <p className="text-xs text-white/70 tracking-wider uppercase mt-1">
                  {current.role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Navigation Controls */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={prevQuote}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Previous quote"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {quotes.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === index ? "w-8 bg-[#d4af37]" : "w-2.5 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextQuote}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Next quote"
          >
            <ChevronRight size={18} />
          </button>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 woven-line opacity-80" />
    </section>
  );
}
