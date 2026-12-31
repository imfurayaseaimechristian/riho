"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, Info, ExternalLink } from "lucide-react";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
  location: string;
  credit: string;
}

const galleryPhotos: GalleryPhoto[] = [
  {
    id: "photo-1",
    src: "/images/kigali-hero.jpg",
    title: "Modern Kigali Skyline",
    category: "Urban & Economic Vision",
    caption: "A wide photograph of Kigali showcasing contemporary infrastructure and green surrounding hills.",
    location: "Kigali, Rwanda",
    credit: "Ana Kenk · Pexels Documentary Collection",
  },
  {
    id: "photo-2",
    src: "/images/youth-learning.jpg",
    title: "Youth Digital Learning & Skills",
    category: "Youth Pathways",
    caption: "Young adults collaborating on digital tools and software skills in a modern workshop setting.",
    location: "Kigali, Rwanda",
    credit: "Bullet Honore · Modern Rwanda Series",
  },
  {
    id: "photo-3",
    src: "/images/women-enterprise.jpg",
    title: "Women Business Leaders",
    category: "Women's Empowerment",
    caption: "Rwandan women enterprise leaders engaging in strategy and cooperative decision making.",
    location: "Kigali, Rwanda",
    credit: "Finix Photographer · Pexels Rwanda",
  },
  {
    id: "photo-4",
    src: "/images/environment-action.jpg",
    title: "Environmental Stewardship",
    category: "Eco Conservation",
    caption: "Community hands nurturing plant life and leading waste-reduction initiatives.",
    location: "Rural Rwanda",
    credit: "Documentary Community Archives",
  },
  {
    id: "photo-5",
    src: "/images/nature-landscape.jpg",
    title: "Natural Landscapes & Trails",
    category: "Community Tourism",
    caption: "Lush green hills and natural biodiversity supporting community-led eco-tourism.",
    location: "Northern Province, Rwanda",
    credit: "Landscape Photography Collection",
  },
  {
    id: "photo-6",
    src: "/images/modern-city.jpg",
    title: "Forward-Looking Infrastructure",
    category: "Heritage & Future",
    caption: "Contemporary urban development integrated harmoniously with Rwanda's natural landscape.",
    location: "Kigali, Rwanda",
    credit: "Architecture & Urban Development Series",
  },
];

export function PhotoGalleryModal() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openModal = (index: number) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const prevPhoto = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! - 1 + galleryPhotos.length) % galleryPhotos.length);
  };

  const nextPhoto = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! + 1) % galleryPhotos.length);
  };

  return (
    <section className="bg-[#f8f6ee] py-20 dark:bg-[#062c1e] transition-colors">
      <div className="content-shell">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
              Documentary Photography
            </span>
            <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
              Authentic Imagery of Modern Rwanda
            </h2>
          </div>
          <p className="text-xs max-w-sm text-[#718078] dark:text-[#b8cdc3]">
            Curated photographic direction adhering to ROHO's modern documentary image guide. Click any photo to expand into slide view.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => openModal(idx)}
              className="group relative cursor-pointer overflow-hidden rounded-lg shadow-md image-zoom border border-[#0b5d3b]/10 bg-[#063d28]"
            >
              <div className="relative aspect-[4/3] w-full">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#063d28]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Maximize Icon */}
                <div className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition-transform group-hover:scale-110">
                  <Maximize2 size={16} />
                </div>

                {/* Card Text */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#d4af37]">
                    {photo.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold">{photo.title}</h3>
                  <p className="mt-1 text-xs text-white/75 line-clamp-1">{photo.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclosure Note */}
        <div className="mt-6 flex items-center gap-2 text-xs text-[#718078] dark:text-[#b8cdc3]">
          <Info size={14} className="text-[#0b5d3b] dark:text-[#d4af37] shrink-0" />
          <span>
            Note: Photography is modern documentary stock illustrating Rwandan context. Original ROHO project photography will replace these over time.
          </span>
        </div>

      </div>

      {/* Modal / Slider Viewport */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={closeModal}
          >
            <div
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#063d28] border border-white/20 text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-30 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors"
                aria-label="Close photo view"
              >
                <X size={20} />
              </button>

              {/* Prev / Next controls */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 grid h-12 w-12 place-items-center rounded-full bg-black/50 text-white hover:bg-[#d4af37] hover:text-[#063d28] transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 grid h-12 w-12 place-items-center rounded-full bg-black/50 text-white hover:bg-[#d4af37] hover:text-[#063d28] transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>

              {/* Active Image */}
              <div className="relative aspect-[16/10] w-full max-h-[60vh] bg-black">
                <img
                  src={galleryPhotos[selectedIndex].src}
                  alt={galleryPhotos[selectedIndex].title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Modal Caption Footer */}
              <div className="p-6 bg-[#08251a] border-t border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest text-[#d4af37]">
                      {galleryPhotos[selectedIndex].category}
                    </span>
                    <h3 className="text-xl font-bold">{galleryPhotos[selectedIndex].title}</h3>
                  </div>
                  <span className="text-xs font-medium text-white/60">
                    {selectedIndex + 1} of {galleryPhotos.length}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/85">
                  {galleryPhotos[selectedIndex].caption}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/60 border-t border-white/10 pt-3">
                  <span>Location: <strong className="text-white">{galleryPhotos[selectedIndex].location}</strong></span>
                  <span>Source: <strong className="text-white">{galleryPhotos[selectedIndex].credit}</strong></span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
