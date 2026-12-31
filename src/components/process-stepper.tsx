"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, FileText, Award, ShieldCheck, ChevronRight, Check } from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  icon: React.ElementType;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Community Dialogue & Listening",
    subtitle: "Informed Consent & Local Assessment",
    description: "Every ROHO initiative begins by consulting community leaders, elders, women, and youth to understand genuine needs, cultural knowledge, and local priorities before designing any intervention.",
    outcomes: [
      "Informed consent and community participation agreements",
      "Identification of local cultural practitioners and elders",
      "Clear definition of community-led priorities",
    ],
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Collaborative Planning & Co-Design",
    subtitle: "Inclusive Strategy Formulation",
    description: "Programmes are co-designed alongside beneficiaries to ensure cultural respect, accessibility, and clear alignment with Rwanda's national development frameworks.",
    outcomes: [
      "Transparent project timelines and resource allocation",
      "Inclusive participation quotas for women and youth",
      "Measurable performance indicators established",
    ],
    icon: FileText,
  },
  {
    number: "03",
    title: "Skill Acquisition & Mentorship",
    subtitle: "Hands-on Practical Capacity Building",
    description: "Delivering vocational training, digital literacy, hospitality mentorship, and artisan quality refinement led by experienced local and international mentors.",
    outcomes: [
      "Practical workshops in digital tools and craft finishing",
      "Mentorship networks for young professionals",
      "Cooperative management & leadership training for women",
    ],
    icon: Award,
  },
  {
    number: "04",
    title: "Sustainable Local Ownership",
    subtitle: "Long-term Economic & Cultural Dignity",
    description: "Transitioning project leadership directly to local community cooperatives and enterprise leads to ensure long-term self-reliance, dignity, and cultural continuity.",
    outcomes: [
      "Direct market connections for artisan products",
      "Self-sustaining community tourism cooperatives",
      "Public impact reporting supported by verified records",
    ],
    icon: ShieldCheck,
  },
];

export function ProcessStepper() {
  const [activeStep, setActiveStep] = useState(0);

  const current = steps[activeStep];
  const IconComponent = current.icon;

  return (
    <section className="bg-[#f8f6ee] py-24 dark:bg-[#08251a] transition-colors">
      <div className="content-shell">

        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-black uppercase tracking-[.2em] text-[#8b5e3c] dark:text-[#d4af37]">
            Principled Methodology
          </span>
          <h2 className="display-font mt-2 text-4xl text-[#0b5d3b] dark:text-white sm:text-5xl">
            How ROHO Operates: 4-Step Process
          </h2>
          <p className="serif-font mt-4 text-lg text-[#5c7067] dark:text-[#b8cdc3]">
            A structured, respectful approach that ensures lasting community ownership from first dialogue to long-term sustainability.
          </p>
        </div>

        {/* Step Navigation Bar */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {steps.map((step, idx) => {
            const isSelected = idx === activeStep;
            const StepIcon = step.icon;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-3.5 p-5 rounded-xl text-left border transition-all ${
                  isSelected
                    ? "bg-[#0b5d3b] text-white border-[#0b5d3b] shadow-lg dark:bg-[#d4af37] dark:text-[#063d28]"
                    : "bg-white text-[#18372b] border-[#0b5d3b]/15 hover:border-[#0b5d3b]/40 dark:bg-[#0d3a2b] dark:text-white dark:border-white/10"
                }`}
              >
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-xs font-black ${
                    isSelected
                      ? "bg-white/20 text-white dark:bg-black/20 dark:text-[#063d28]"
                      : "bg-[#0b5d3b]/10 text-[#0b5d3b] dark:bg-white/10 dark:text-[#d4af37]"
                  }`}
                >
                  {step.number}
                </div>
                <div>
                  <span className="block text-xs font-extrabold uppercase tracking-wider opacity-80">
                    Step {step.number}
                  </span>
                  <span className="block text-sm font-bold truncate max-w-[170px]">
                    {step.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid gap-8 lg:grid-cols-12 rounded-2xl border border-[#0b5d3b]/15 bg-white dark:bg-[#0d3a2b] p-8 sm:p-12 shadow-xl"
          >
            {/* Left Description Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b5d3b]/10 text-[#0b5d3b] dark:bg-white/10 dark:text-[#d4af37]">
                    <IconComponent size={24} />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest text-[#8b5e3c] dark:text-[#d4af37]">
                      {current.subtitle}
                    </span>
                    <h3 className="display-font text-2xl font-bold text-[#0b5d3b] dark:text-white">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <p className="serif-font mt-6 text-lg leading-8 text-[#345244] dark:text-[#edf4f0]">
                  {current.description}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="mt-8 pt-6 border-t border-[#0b5d3b]/10 dark:border-white/10 flex items-center justify-between text-xs font-bold text-[#718078] dark:text-[#b8cdc3]">
                <span>Stage {activeStep + 1} of 4</span>
                <div className="flex gap-1.5">
                  {steps.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full transition-all ${
                        i === activeStep ? "w-6 bg-[#0b5d3b] dark:bg-[#d4af37]" : "w-2 bg-black/10 dark:bg-white/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Outcomes Column */}
            <div className="lg:col-span-5 rounded-xl bg-[#f8f6ee] dark:bg-[#062c1e] p-7 border border-[#0b5d3b]/10 dark:border-white/10 flex flex-col justify-between">
              <div>
                <h4 className="display-font text-sm font-extrabold uppercase tracking-widest text-[#0b5d3b] dark:text-[#d4af37]">
                  Key Deliverables & Ethics
                </h4>
                <ul className="mt-5 space-y-4 text-sm text-[#18372b] dark:text-[#edf4f0]">
                  {current.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0b5d3b] text-white dark:bg-[#d4af37] dark:text-[#063d28] mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="leading-6 font-medium">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0b5d3b]/10 dark:border-white/10 text-xs font-bold text-[#8b5e3c] dark:text-[#d4af37]">
                Verified Community Framework
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
