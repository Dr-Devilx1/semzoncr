"use client";

import { stats } from "@/data/company";
import { useCounterAnimation } from "@/hooks/useGsapScroll";
import { motion } from "framer-motion";

function StatItem({
  label,
  value,
  suffix,
  index,
}: {
  label: string;
  value: number;
  suffix: string;
  index: number;
}) {
  const counterRef = useCounterAnimation(value, suffix);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative group"
    >
      <div className="absolute -inset-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <span
          ref={counterRef}
          className="block text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight"
        >
          0{suffix}
        </span>
        <span className="block mt-2 text-sm md:text-base font-medium text-muted uppercase tracking-wider">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="section-padding bg-light-bg relative overflow-hidden" aria-label="Global Impact">
      <div className="absolute inset-0 bg-dot opacity-50" />
      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
            Global Impact
          </span>
          <h2 className="heading-section text-primary max-w-3xl">
            Four decades of engineering trust across borders
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <StatItem
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
