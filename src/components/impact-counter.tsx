"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Award, Users, BookOpen, Layers } from "lucide-react";

interface ImpactStat {
  label: string;
  category: string;
  description: string;
  icon: React.ElementType;
}

const stats: ImpactStat[] = [
  {
    label: "Cultural Heritage Archives",
    category: "Heritage & Oral History",
    description: "Documenting oral traditions, traditional music, and craft techniques for intergenerational preservation.",
    icon: BookOpen,
  },
  {
    label: "Community Tourism Networks",
    category: "Local Economy",
    description: "Connecting local guides, artisan cooperatives, and cultural sites with fair, responsible markets.",
    icon: Users,
  },
  {
    label: "Youth Employment Pathways",
    category: "Education & Skills",
    description: "Practical vocational training, digital literacy, and mentorship routes for young community members.",
    icon: Award,
  },
  {
    label: "Women-Led Enterprises",
    category: "Cooperative Leadership",
    description: "Business management, technical crafts, and financial literacy tailored for women-led initiatives.",
    icon: HeartHandshake,
  },
  {
    label: "Craft Quality Standards",
    category: "Artisan Livelihoods",
    description: "Helping craft creators optimize materials, packaging, pricing, and ethical trade distribution.",
    icon: Layers,
  },
  {
    label: "Transparent Impact Records",
    category: "Accountability",
    description: "Measuring genuine outcomes with verified documentation and respectful community feedback.",
    icon: ShieldCheck,
  },
];

export function ImpactCounterSection() {
  return (
    <section className="bg-[#f8f6ee] py-20 dark:bg-[#08251a] transition-colors">
      <div className="content-shell">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
            Principled & Evidence-Based
          </span>
          <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
            Our Key Programme Indicators
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5c7067] dark:text-[#b8cdc3]">
            ROHO measures success through authentic community participation, skill acquisition, and transparent public reporting.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-lg border border-[#0b5d3b]/15 bg-white p-8 transition-all hover:border-[#0b5d3b] hover:shadow-xl dark:bg-[#0d3a2b] dark:border-white/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#0b5d3b]/10 text-[#0b5d3b] group-hover:bg-[#0b5d3b] group-hover:text-white dark:bg-white/10 dark:text-[#d4af37] transition-colors">
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-black text-[#d4af37]">0{idx + 1}</span>
                  </div>
                  <span className="mt-6 block text-xs font-extrabold uppercase tracking-widest text-[#8b5e3c] dark:text-[#d4af37]">
                    {stat.category}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#18372b] dark:text-white">
                    {stat.label}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5c7067] dark:text-[#b8cdc3]">
                    {stat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0b5d3b]/10 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#0b5d3b] dark:text-[#6baf6b]">
                  <span>Verified Framework</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
