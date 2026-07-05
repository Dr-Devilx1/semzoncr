"use client";

import { useState } from "react";
import { industries } from "@/data/industries";
import { motion, AnimatePresence } from "framer-motion";

export function Industries() {
  const [activeId, setActiveId] = useState<(typeof industries)[number]["id"]>(industries[0].id);

  const active = industries.find((i) => i.id === activeId) ?? industries[0];

  return (
    <section
      className="section-padding bg-light-bg relative overflow-hidden"
      aria-label="Industries We Transform"
    >
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
            Sectors
          </span>
          <h2 className="heading-section text-primary">
            Industries We Transform
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {industries.map((industry) => (
              <button
                key={industry.id}
                onClick={() => setActiveId(industry.id)}
                className={`group text-left p-6 rounded-2xl transition-all duration-500 ${
                  activeId === industry.id
                    ? "bg-primary text-white shadow-xl shadow-primary/20"
                    : "bg-white hover:bg-white/80 text-dark-text"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl md:text-2xl font-bold">{industry.title}</h3>
                  <span
                    className={`text-2xl font-bold transition-colors ${
                      activeId === industry.id ? "text-secondary" : "text-primary/20"
                    }`}
                  >
                    {industry.stat}
                  </span>
                </div>
                {activeId === industry.id && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-3 text-white/70 leading-relaxed"
                  >
                    {industry.description}
                  </motion.p>
                )}
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-primary rounded-3xl p-10 md:p-14 flex flex-col justify-end overflow-hidden"
              >
                <div className="absolute inset-0 bg-grid opacity-10" />
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
                <div className="relative">
                  <span className="text-8xl md:text-9xl font-bold text-white/10 absolute -top-16 right-0">
                    {active.stat}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
                    {active.statLabel}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {active.title}
                  </h3>
                  <p className="text-lg text-white/70 max-w-lg leading-relaxed">
                    {active.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
