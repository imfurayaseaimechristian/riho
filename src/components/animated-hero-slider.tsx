"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";

export interface HeroSlideData {
  id: string;
  eyebrow: string;
  titleLead: string;
  titleHighlight: string;
  titleEnd: string;
  intro: string;
  image: string;
  imageAlt: string;
  badge: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
}

const defaultSlides: HeroSlideData[] = [
  {
    id: "slide-1",
    eyebrow: "Rwanda · Community-Led Futures",
    titleLead: "Preserving heritage.",
    titleHighlight: "Empowering communities.",
    titleEnd: "Building hope.",
    intro: "Rock of Hope (ROHO) is an independent public-benefit organisation in Rwanda protecting cultural heritage, strengthening skills, and opening inclusive opportunities.",
    image: "/images/kigali-hero.jpg",
    imageAlt: "Aerial overview of Kigali skyline and green hills in modern Rwanda",
    badge: "Forward-Looking Rwanda",
    primaryButtonText: "Explore our programmes",
    primaryButtonLink: "/programmes",
    secondaryButtonText: "Get involved",
    secondaryButtonLink: "/get-involved",
  },
  {
    id: "slide-2",
    eyebrow: "Youth Pathways & Employability",
    titleLead: "Practical skills.",
    titleHighlight: "Entrepreneurial routes.",
    titleEnd: "Confident tomorrows.",
    intro: "Supporting young professionals and creative artisans with digital tools, hospitality mentorship, and direct pathways toward sustainable livelihoods.",
    image: "/images/youth-learning.jpg",
    imageAlt: "Young Rwandan professionals collaborating in a digital skills workshop",
    badge: "Digital Skills & Mentorship",
    primaryButtonText: "Youth programmes",
    primaryButtonLink: "/programmes#youth",
    secondaryButtonText: "Partner with us",
    secondaryButtonLink: "/contact",
  },
  {
    id: "slide-3",
    eyebrow: "Women's Economic Empowerment",
    titleLead: "Shaping leadership.",
    titleHighlight: "Strengthening cooperatives.",
    titleEnd: "Creating equality.",
    intro: "Advancing technical, financial, and executive capacity for women-led enterprises and local artisan cooperatives across rural and urban communities.",
    image: "/images/women-enterprise.jpg",
    imageAlt: "Rwandan women enterprise leaders collaborating in a modern setting",
    badge: "Cooperative Leadership",
    primaryButtonText: "Women's initiatives",
    primaryButtonLink: "/programmes#women",
    secondaryButtonText: "Our vision",
    secondaryButtonLink: "/about",
  },
  {
    id: "slide-4",
    eyebrow: "Environmental Stewardship",
    titleLead: "Protecting nature.",
    titleHighlight: "Nurturing landscapes.",
    titleEnd: "Sustaining life.",
    intro: "Combining community conservation awareness with waste reduction and green eco-tourism initiatives for future generations.",
    image: "/images/nature-landscape.jpg",
    imageAlt: "Lush green natural hill landscape in rural Rwanda",
    badge: "Eco-Stewardship",
    primaryButtonText: "Environmental action",
    primaryButtonLink: "/programmes#environment",
    secondaryButtonText: "Learn about impact",
    secondaryButtonLink: "/impact",
  },
];

export function AnimatedHeroSlider({ slides = defaultSlides }: { slides?: HeroSlideData[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(timer);
  }, [isPlaying, nextSlide]);

  const slide = slides[currentIndex];

  return (
    <section className="relative min-h-[640px] overflow-hidden bg-[#031c14] text-white lg:min-h-[700px]">

      {/* Full-Bleed Sliding Photo Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={slide.id + "-bg"}
            initial={{ opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={currentIndex === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#032f21]/95 via-[#063d28]/75 to-[#063d28]/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#031c14] via-transparent to-black/20" />
      </div>

      {/* Main Content Container */}
      <div className="content-shell relative z-20 flex min-h-[640px] flex-col justify-between pb-12 pt-28 lg:min-h-[700px] lg:pb-14 lg:pt-32">
        <div className="flex flex-1 items-center py-8 lg:py-10">
          <div className="max-w-[760px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id + "-text"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {/* Eyebrow Badge */}
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-0.5 w-10 bg-[#d4af37]" />
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#d4af37]/20 px-4 py-1 text-xs font-black uppercase tracking-[.2em] text-[#d4af37] border border-[#d4af37]/40 backdrop-blur">
                    <Sparkles size={13} className="text-[#d4af37]" />
                    {slide.eyebrow}
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="display-font text-[42px] font-normal leading-[1.05] tracking-tight text-white drop-shadow-md sm:text-[60px] lg:text-[72px]">
                  {slide.titleLead} <br />
                  <span className="relative inline-block font-extrabold text-[#d4af37]">
                    {slide.titleHighlight}
                  </span>{" "}
                  <br />
                  {slide.titleEnd}
                </h1>

                {/* Introductory Paragraph */}
                <p className="serif-font mt-5 max-w-[620px] text-lg leading-8 text-white/90 drop-shadow-sm sm:text-xl">
                  {slide.intro}
                </p>

                {/* Call-to-Action Buttons */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href={slide.primaryButtonText ? slide.primaryButtonLink : "/programmes"}
                    className="inline-flex items-center justify-center gap-3 rounded-[4px] bg-[#d4af37] px-8 py-4 text-sm font-black text-[#063d28] shadow-lg shadow-[#d4af37]/20 transition-all hover:bg-[#e2c45a] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {slide.primaryButtonText} <ArrowRight size={18} />
                  </Link>
                  <Link
                    href={slide.secondaryButtonText ? slide.secondaryButtonLink : "/get-involved"}
                    className="inline-flex items-center justify-center rounded-[4px] border border-white/40 bg-black/20 backdrop-blur px-7 py-4 text-sm font-black text-white transition-all hover:border-white hover:bg-white/15 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {slide.secondaryButtonText}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2" role="group" aria-label="Choose a featured story">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === currentIndex ? "true" : undefined}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  idx === currentIndex
                    ? "w-10 bg-[#d4af37]"
                    : "w-5 bg-white/40 hover:bg-white/75"
                }`}
              >
                <span className="sr-only">{item.badge}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-1 text-xs font-semibold tabular-nums text-white/70">
              {String(currentIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/25 text-white transition hover:border-white hover:bg-white/15"
              aria-label={isPlaying ? "Pause auto slide" : "Play auto slide"}
              title={isPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} className="ml-0.5" />}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/25 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#063d28]"
                aria-label="Previous slide"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/25 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#063d28]"
                aria-label="Next slide"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
