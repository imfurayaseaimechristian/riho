"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles, MapPin, ShieldCheck } from "lucide-react";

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
  const [direction, setDirection] = useState<"left" | "right">("right");

  const nextSlide = useCallback(() => {
    setDirection("right");
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setDirection("left");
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

  const slideVariants: Variants = {
    enter: (dir: string) => ({
      x: dir === "right" ? "100%" : "-100%",
      opacity: 0.2,
      scale: 1.08,
    }),
    center: {
      x: "0%",
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
    exit: (dir: string) => ({
      x: dir === "right" ? "-50%" : "50%",
      opacity: 0.2,
      scale: 1.05,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="relative overflow-hidden text-white select-none min-h-[680px] lg:min-h-[720px] bg-black">

      {/* Full-Bleed Sliding Photo Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={slide.id + "-bg"}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 h-full w-full"
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Text-Safe Dual Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#063d28]/95 via-[#063d28]/85 to-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#063d28] via-transparent to-black/40 z-10" />

        {/* Soft Woven Background Pattern */}
        <div className="absolute inset-0 opacity-15 soft-pattern z-10 pointer-events-none" />
        <div className="absolute inset-0 woven-pattern-bg opacity-25 z-10 pointer-events-none" />
      </div>

      {/* Main Content Container */}
      <div className="content-shell relative z-20 min-h-[720px] lg:min-h-[780px] pt-28 pb-16 lg:pt-36 lg:pb-20 flex flex-col justify-between">

        {/* Content & Floating Preview Panel Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr] min-h-[480px]">

          {/* Left Text Block */}
          <div className="max-w-[700px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id + "-text"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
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
                <h1 className="display-font text-[44px] leading-[1.03] font-normal sm:text-[62px] lg:text-[76px] tracking-tight text-white drop-shadow-md">
                  {slide.titleLead} <br />
                  <span className="relative inline-block font-extrabold text-[#d4af37]">
                    {slide.titleHighlight}
                  </span>{" "}
                  <br />
                  {slide.titleEnd}
                </h1>

                {/* Introductory Paragraph */}
                <p className="serif-font mt-6 max-w-[620px] text-lg sm:text-xl leading-8 text-white/90 drop-shadow-sm">
                  {slide.intro}
                </p>

                {/* Call-to-Action Buttons */}
                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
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

          {/* Right Floating Glassmorphic Slide Preview Card */}
          <div className="hidden lg:block relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id + "-card"}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative overflow-hidden rounded-2xl border border-white/20 bg-black/40 backdrop-blur-xl p-8 shadow-2xl text-white max-w-md ml-auto"
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#d4af37]">
                    <MapPin size={14} />
                    Documentary Photo Focus
                  </span>
                  <span className="text-xs font-extrabold text-white/70">
                    0{currentIndex + 1} / 0{slides.length}
                  </span>
                </div>

                {/* Slide Preview Title & Badge */}
                <span className="inline-block rounded-full bg-[#d4af37]/20 px-3 py-1 text-xs font-bold text-[#d4af37] border border-[#d4af37]/30 mb-3">
                  {slide.badge}
                </span>

                <h3 className="display-font text-xl font-bold leading-snug">
                  {slide.imageAlt}
                </h3>

                {/* ROHO Principle Note */}
                <div className="mt-6 pt-5 border-t border-white/15 flex items-start gap-3 text-xs text-white/85">
                  <ShieldCheck size={20} className="text-[#d4af37] shrink-0 mt-0.5" />
                  <p className="leading-5">
                    <strong className="text-white">ROHO Ethos:</strong> Community knowledge leads. Informed consent and local participation build lasting dignity.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Interactive Controls & Slide Tabs */}
        <div className="mt-12 pt-6 border-t border-white/20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between z-30">

          {/* Slide Indicator Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setDirection(idx > currentIndex ? "right" : "left");
                  setCurrentIndex(idx);
                }}
                className={`flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold transition-all border ${
                  idx === currentIndex
                    ? "bg-[#d4af37] text-[#063d28] border-[#d4af37] shadow-lg"
                    : "bg-black/30 backdrop-blur text-white/80 border-white/20 hover:bg-white/20 hover:text-white"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              >
                <span>0{idx + 1}</span>
                <span className="hidden md:inline">{item.badge}</span>
              </button>
            ))}
          </div>

          {/* Autoplay & Direction Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/30 backdrop-blur text-white transition hover:bg-white/20 hover:border-white"
              aria-label={isPlaying ? "Pause auto slide" : "Play auto slide"}
              title={isPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} className="ml-0.5" />}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/30 backdrop-blur text-white transition hover:bg-[#d4af37] hover:text-[#063d28] hover:border-[#d4af37]"
                aria-label="Previous slide"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={nextSlide}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/30 backdrop-blur text-white transition hover:bg-[#d4af37] hover:text-[#063d28] hover:border-[#d4af37]"
                aria-label="Next slide"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Signature Woven Line */}
      <div className="absolute bottom-0 left-0 right-0 woven-line opacity-90 z-20" />
    </section>
  );
}
