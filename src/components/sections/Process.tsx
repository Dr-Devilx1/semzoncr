"use client";

import { useRef, useEffect, useState } from "react";
import { processSteps } from "@/data/company";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    gsap.fromTo(
      progress,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 40%",
          end: "bottom 60%",
          scrub: 1,
          onUpdate: (self) => {
            const step = Math.min(
              Math.floor(self.progress * processSteps.length),
              processSteps.length - 1
            );
            setActiveStep(step);
          },
        },
      }
    );
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding bg-primary relative overflow-hidden"
      aria-label="Our Process"
    >
      <div className="absolute inset-0 bg-grid opacity-5" />
      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
            How We Work
          </span>
          <h2 className="heading-section text-white max-w-2xl">
            From concept to commissioning — a seamless process
          </h2>
        </motion.div>

        <div className="relative mb-16 hidden lg:block">
          <div className="h-0.5 bg-white/10 rounded-full">
            <div
              ref={progressRef}
              className="h-full bg-gradient-to-r from-secondary to-secondary-light rounded-full origin-left"
            />
          </div>
          <div className="flex justify-between mt-4">
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                className={`text-center transition-all duration-500 ${
                  i <= activeStep ? "opacity-100" : "opacity-30"
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold mb-2 transition-all duration-500 ${
                    i <= activeStep
                      ? "bg-secondary text-white"
                      : "bg-white/10 text-white/50"
                  }`}
                >
                  {step.step}
                </span>
                <span className="block text-xs text-white/70 font-medium">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-2xl border transition-all duration-500 ${
                i === activeStep
                  ? "bg-white/10 border-secondary/50 backdrop-blur-sm"
                  : "bg-white/5 border-white/10"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-secondary">{step.step}</span>
                {i < processSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-white/30 hidden md:block" />
                )}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
