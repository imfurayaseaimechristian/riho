"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Mountain,
  Users,
  HeartHandshake,
  Sprout,
  BookOpen,
  Eye,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export interface ProgrammeItem {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDetails: string;
  image: string;
  imageAlt: string;
  icon: React.ElementType;
}

export type ManagedProgrammeItem = Omit<ProgrammeItem, "icon">;

const programmesData: ProgrammeItem[] = [
  {
    id: "heritage",
    title: "Cultural Heritage Preservation",
    category: "Heritage & Knowledge",
    description: "Supporting the preservation and sharing of traditional knowledge, arts, music, dance, clothing, crafts and oral histories.",
    fullDetails: "ROHO works directly with elders, cultural practitioners, and youth to document oral archives, safeguard traditional craftsmanship, and organize community heritage workshops that build pride and cultural continuity.",
    image: "/images/youth-learning.jpg",
    imageAlt: "Cultural knowledge exchange and heritage workshop session",
    icon: Palette,
  },
  {
    id: "tourism",
    title: "Community-Based Tourism",
    category: "Sustainable Livelihoods",
    description: "Strengthening community participation in responsible tourism and helping local initiatives connect with opportunities.",
    fullDetails: "Empowering local community tour guides, heritage artisans, and hospitality cooperatives to welcome visitors respectfully while retaining financial benefit directly within local villages.",
    image: "/images/kigali-hero.jpg",
    imageAlt: "Community-led tourism initiative and landscape in Rwanda",
    icon: Mountain,
  },
  {
    id: "youth",
    title: "Youth Skills & Employment Pathways",
    category: "Education & Capacity",
    description: "Supporting practical learning, mentorship, entrepreneurship and pathways towards work and self-employment.",
    fullDetails: "Offering hands-on workshops in digital tools, hospitality excellence, creative arts, and enterprise management to bridge the transition from education to self-reliance.",
    image: "/images/youth-learning.jpg",
    imageAlt: "Young adults engaging in practical digital skills and vocational training",
    icon: Users,
  },
  {
    id: "women",
    title: "Women’s Economic Empowerment",
    category: "Gender & Enterprise",
    description: "Promoting women’s technical, business and leadership skills and supporting women-led enterprises.",
    fullDetails: "Focusing on financial literacy, leadership training, cooperative governance, and product innovation to give women-led small businesses a competitive, sustainable edge.",
    image: "/images/women-enterprise.jpg",
    imageAlt: "Women entrepreneurs collaborating in a business strategy workshop",
    icon: HeartHandshake,
  },
  {
    id: "craft",
    title: "Craft & Creative Livelihoods",
    category: "Artisan Economy",
    description: "Helping artisans and creative practitioners develop products, improve quality and reach responsible markets.",
    fullDetails: "Connecting traditional Rwandan craftsmanship with ethical global markets, improving product finishing, packaging, costing strategies, and fair-trade standards.",
    image: "/images/women-enterprise.jpg",
    imageAlt: "Rwandan artisans refining creative handcrafted products",
    icon: Briefcase,
  },
  {
    id: "environment",
    title: "Environmental Responsibility",
    category: "Eco-Stewardship",
    description: "Encouraging environmental responsibility and wider participation in cultural and tourism activities.",
    fullDetails: "Promoting tree planting, community waste reduction, sustainable resource usage, and ecological conservation integrated into daily community life.",
    image: "/images/environment-action.jpg",
    imageAlt: "Community members participating in environmental conservation action",
    icon: Sprout,
  },
  {
    id: "education",
    title: "Cultural Education & Exchange",
    category: "Intercultural Learning",
    description: "Creating school, university, workshop and international learning connections.",
    fullDetails: "Facilitating cross-cultural dialogues, educational school visits, and collaborative research partnerships that share Rwanda's rich heritage with international audiences.",
    image: "/images/youth-learning.jpg",
    imageAlt: "Students and mentors engaging in cultural education dialogue",
    icon: BookOpen,
  },
  {
    id: "inclusion",
    title: "Inclusive Tourism & Accessibility",
    category: "Universal Access",
    description: "Supporting accessible experiences and participation of persons with disabilities.",
    fullDetails: "Ensuring cultural venues, community trails, and educational workshops adopt accessible designs so everyone, regardless of ability, can participate fully.",
    image: "/images/nature-landscape.jpg",
    imageAlt: "Accessible community trail and inclusive gathering space",
    icon: Eye,
  },
];

const programmeIcons: Record<string, React.ElementType> = {
  heritage: Palette,
  tourism: Mountain,
  youth: Users,
  women: HeartHandshake,
  craft: Briefcase,
  environment: Sprout,
  education: BookOpen,
  inclusion: Eye,
};

function withIcon(programme: ManagedProgrammeItem): ProgrammeItem {
  return { ...programme, icon: programmeIcons[programme.id] ?? Sprout };
}

export function ProgrammeCarousel({ items }: { items?: ManagedProgrammeItem[] }) {
  const [visibleProgrammes, setVisibleProgrammes] = useState(() => items?.length ? items.map(withIcon) : programmesData);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (items?.length) return;

    let cancelled = false;
    async function loadProgrammes() {
      try {
        const response = await fetch("/api/cms/programmes");
        if (!response.ok) throw new Error("Unable to load public programmes");
        const records = await response.json() as Array<{
          slug: string;
          title: string;
          summary: string;
          description: string;
          image?: string | null;
          published: boolean;
        }>;
        if (cancelled || records.length === 0) return;
        const published = records.filter((programme) => programme.published);
        if (published.length === 0) return;
        setVisibleProgrammes(published.map((programme) => withIcon({
          id: programme.slug,
          title: programme.title,
          category: "ROHO Programme",
          description: programme.summary,
          fullDetails: programme.description,
          image: programme.image || programmesData.find((item) => item.id === programme.slug)?.image || "/images/youth-learning.jpg",
          imageAlt: programme.title,
        })));
        setActiveIdx(0);
      } catch {
        if (!cancelled) setLoadError("Published programmes could not be refreshed. Showing standard focus areas.");
      }
    }
    void loadProgrammes();
    return () => { cancelled = true; };
  }, [items]);

  const nextProg = () => {
    setActiveIdx((prev) => (prev + 1) % visibleProgrammes.length);
  };

  const prevProg = () => {
    setActiveIdx((prev) => (prev - 1 + visibleProgrammes.length) % visibleProgrammes.length);
  };

  const activeProg = visibleProgrammes[activeIdx];
  const IconComponent = activeProg.icon;

  return (
    <section className="bg-[#f8f6ee] py-20 dark:bg-[#062c1e] transition-colors">
      <div className="content-shell">
        {loadError && <p role="status" className="mb-5 text-xs text-[#8b5e3c]">{loadError}</p>}

        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c]">
              Interactive Programme Explorer
            </span>
            <h2 className="display-font mt-2 text-4xl font-normal text-[#0b5d3b] dark:text-[#6baf6b] sm:text-5xl">
              Our Core Focus Areas
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prevProg}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#0b5d3b]/20 bg-white text-[#0b5d3b] hover:bg-[#0b5d3b] hover:text-white dark:border-white/20 dark:bg-transparent dark:text-white transition-all"
              aria-label="Previous programme"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextProg}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#0b5d3b]/20 bg-white text-[#0b5d3b] hover:bg-[#0b5d3b] hover:text-white dark:border-white/20 dark:bg-transparent dark:text-white transition-all"
              aria-label="Next programme"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Category Pills Slider Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {visibleProgrammes.map((prog, idx) => {
            const Icon = prog.icon;
            const isSelected = idx === activeIdx;
            return (
              <button
                key={prog.id}
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold transition-all border ${
                  isSelected
                    ? "bg-[#0b5d3b] text-white border-[#0b5d3b] shadow-md dark:bg-[#d4af37] dark:text-[#063d28]"
                    : "bg-white text-[#18372b] border-[#0b5d3b]/15 hover:border-[#0b5d3b]/40 dark:bg-white/10 dark:text-white/80"
                }`}
              >
                <Icon size={15} />
                <span>{prog.title}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Slide Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProg.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid gap-8 lg:grid-cols-12 overflow-hidden rounded-xl border border-[#0b5d3b]/15 bg-white dark:bg-[#093525] shadow-lg"
          >
            {/* Left Image Showcase */}
            <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[460px] image-zoom">
              <img
                src={activeProg.image}
                alt={activeProg.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/85 via-black/20 to-transparent" />

              <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-[#063d28]/90 px-4 py-1.5 text-xs font-bold text-[#d4af37] backdrop-blur border border-[#d4af37]/30">
                <IconComponent size={15} />
                <span>{String(activeIdx + 1).padStart(2, "0")} / {String(visibleProgrammes.length).padStart(2, "0")}</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                  {activeProg.category}
                </span>
                <h3 className="mt-2 text-2xl font-black">{activeProg.title}</h3>
              </div>
            </div>

            {/* Right Details Panel */}
            <div className="flex flex-col justify-between p-8 lg:col-span-6 lg:p-12">
              <div>
                <span className="inline-block rounded bg-[#0b5d3b]/10 dark:bg-white/10 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#0b5d3b] dark:text-[#d4af37]">
                  {activeProg.category}
                </span>
                <h3 className="display-font mt-4 text-3xl font-bold text-[#0b5d3b] dark:text-white">
                  {activeProg.title}
                </h3>
                <p className="mt-4 text-lg font-semibold leading-7 text-[#18372b] dark:text-[#edf4f0]">
                  {activeProg.description}
                </p>
                <div className="mt-6 border-l-2 border-[#d4af37] pl-5">
                  <p className="serif-font text-base leading-7 text-[#5c7067] dark:text-[#b8cdc3]">
                    {activeProg.fullDetails}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#0b5d3b]/15 flex items-center justify-between">
                <Link
                  href="/programmes"
                  className="inline-flex items-center gap-2.5 text-sm font-black text-[#0b5d3b] dark:text-[#d4af37] hover:underline"
                >
                  View full programme framework <ArrowRight size={17} />
                </Link>
                <span className="text-xs text-[#718078] dark:text-white/40 font-medium">
                  ROHO Initiative
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
