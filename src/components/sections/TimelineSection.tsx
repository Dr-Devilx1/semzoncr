"use client";

import { useRef, useState, useEffect } from "react";
import { timeline } from "@/data/timeline";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeYear, setActiveYear] = useState(timeline[0].year);

  const activeMilestone = timeline.find((m) => m.year === activeYear) ?? timeline[0];

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="section-padding bg-white relative overflow-hidden"
      aria-label="Our Story"
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
              Since 1980
            </span>
            <h2 className="heading-section text-primary mb-6">
              Engineering Excellence Story
            </h2>
            <p className="text-lg text-muted leading-relaxed mb-8">
              From a precision machining workshop in Lahore to a multinational
              engineering firm — four decades of innovation, growth, and
              industrial impact.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeYear}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="p-8 bg-light-bg rounded-2xl border border-border/50"
              >
                <span className="text-5xl font-bold text-gradient">{activeYear}</span>
                <h3 className="text-xl font-bold text-primary mt-4 mb-3">
                  {activeMilestone.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {activeMilestone.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative pl-8">
            <div
              ref={lineRef}
              className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary origin-top"
            />
            <div className="space-y-2">
              {timeline.map((milestone) => (
                <button
                  key={milestone.year}
                  onClick={() => setActiveYear(milestone.year)}
                  className={`relative w-full text-left py-6 pl-8 transition-all duration-300 group ${
                    activeYear === milestone.year ? "opacity-100" : "opacity-40 hover:opacity-70"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[calc(50%-12px)] w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      activeYear === milestone.year
                        ? "bg-secondary border-secondary scale-125"
                        : "bg-white border-primary group-hover:border-secondary"
                    }`}
                  />
                  <span className="text-sm font-semibold text-secondary">
                    {milestone.year}
                  </span>
                  <h4 className="text-lg font-bold text-primary mt-1">
                    {milestone.title}
                  </h4>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
