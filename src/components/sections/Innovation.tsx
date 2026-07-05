"use client";

import { innovationPillars } from "@/data/industries";
import { motion } from "framer-motion";
import { Cpu, Zap, Leaf } from "lucide-react";

const iconMap = {
  cpu: Cpu,
  zap: Zap,
  leaf: Leaf,
};

export function Innovation() {
  return (
    <section
      className="section-padding bg-white relative overflow-hidden"
      aria-label="Future Innovation"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-light-bg to-transparent pointer-events-none" />
      <div className="container-wide relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
              Looking Ahead
            </span>
            <h2 className="heading-section text-primary mb-6">
              Future Innovation
            </h2>
            <p className="text-lg text-muted leading-relaxed mb-8">
              We don&apos;t just build for today — we engineer the infrastructure
              of tomorrow. Smart automation, energy efficiency, and sustainable
              manufacturing define our vision for the next era of industrial
              excellence.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <span className="block text-4xl font-bold text-gradient">4.0</span>
                <span className="text-xs text-muted uppercase tracking-wider">Industry</span>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <span className="block text-4xl font-bold text-gradient">AI</span>
                <span className="text-xs text-muted uppercase tracking-wider">Driven</span>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <span className="block text-4xl font-bold text-gradient">0</span>
                <span className="text-xs text-muted uppercase tracking-wider">Waste Goal</span>
              </div>
            </div>
          </motion.div>

          <div className="space-y-6">
            {innovationPillars.map((pillar, i) => {
              const Icon = iconMap[pillar.icon];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group flex gap-6 p-8 bg-light-bg rounded-2xl border border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary flex items-center justify-center group-hover:bg-secondary transition-colors duration-500">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
