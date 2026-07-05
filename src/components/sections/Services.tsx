"use client";

import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const totalWidth = track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: -totalWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const index = Math.min(
            Math.floor(self.progress * services.length),
            services.length - 1
          );
          setActiveIndex(index);
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-primary overflow-hidden"
      aria-label="Services"
    >
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="absolute top-12 left-12 lg:left-24 z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-2 block">
          What We Build
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Our Services
        </h2>
        <div className="mt-4 flex items-center gap-2 text-white/50 text-sm">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <div className="w-16 h-px bg-white/20">
            <div
              className="h-full bg-secondary transition-all duration-300"
              style={{
                width: `${((activeIndex + 1) / services.length) * 100}%`,
              }}
            />
          </div>
          <span>{String(services.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div ref={trackRef} className="flex items-center h-screen pl-[40vw]">
        {services.map((service, i) => (
          <div
            key={service.id}
            className="flex-shrink-0 w-[70vw] md:w-[50vw] lg:w-[40vw] px-8 md:px-12 flex flex-col justify-center min-h-screen"
          >
            <span className="text-8xl md:text-9xl font-bold text-white/5 absolute -mt-20 select-none">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3
              className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 transition-all duration-500 ${
                activeIndex === i ? "text-white" : "text-white/30"
              }`}
            >
              {service.title}
            </h3>
            <p
              className={`text-lg md:text-xl leading-relaxed max-w-lg mb-8 transition-all duration-500 ${
                activeIndex === i ? "text-white/80" : "text-white/20"
              }`}
            >
              {service.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-500 ${
                    activeIndex === i
                      ? "border-secondary/50 text-secondary bg-secondary/10"
                      : "border-white/10 text-white/20"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            {activeIndex === i && (
              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-2 text-secondary font-semibold group"
              >
                Discuss this service
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            )}
          </div>
        ))}
        <div className="flex-shrink-0 w-[30vw]" />
      </div>
    </section>
  );
}
