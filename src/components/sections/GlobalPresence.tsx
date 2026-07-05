"use client";

import { useEffect, useRef } from "react";
import { globalLocations } from "@/data/industries";
import { company } from "@/data/company";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GlobalPresence() {
  const mapRef = useRef<SVGSVGElement>(null);
  const linesRef = useRef<SVGGElement>(null);

  const lahore = globalLocations[0];

  useEffect(() => {
    const lines = linesRef.current?.querySelectorAll(".connection-line");
    if (!lines) return;

    lines.forEach((line, i) => {
      gsap.fromTo(
        line,
        { strokeDashoffset: 200 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          delay: i * 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    });
  }, []);

  return (
    <section
      className="section-padding bg-light-bg relative overflow-hidden"
      aria-label="Global Presence"
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-4 block">
              Worldwide
            </span>
            <h2 className="heading-section text-primary mb-6">Global Presence</h2>
            <p className="text-lg text-muted leading-relaxed mb-10">
              Headquartered in Lahore with strategic operations across{" "}
              {company.countries.join(", ")} — delivering engineering excellence
              wherever industry demands precision.
            </p>

            <div className="space-y-4">
              {globalLocations.map((loc, i) => (
                <motion.div
                  key={loc.country}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border/50 hover:border-primary/20 transition-colors group"
                >
                  <div className="w-3 h-3 rounded-full bg-secondary group-hover:scale-125 transition-transform" />
                  <div>
                    <span className="font-bold text-primary">{loc.country}</span>
                    <span className="text-muted text-sm ml-2">
                      {loc.city} · {loc.role}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-lg mx-auto w-full"
          >
            <svg
              ref={mapRef}
              viewBox="0 0 100 100"
              className="w-full h-full"
              aria-label="World map showing SEMZON global locations"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#241F60" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#241F60" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="100" height="100" fill="url(#mapGlow)" rx="4" />

              {/* Simplified continent shapes */}
              <ellipse cx="50" cy="50" rx="45" ry="40" fill="#F7F8FC" stroke="#E5E7EB" strokeWidth="0.3" />
              <path
                d="M30 35 Q35 30 42 32 Q48 28 55 32 Q62 30 68 35 Q72 40 70 48 Q68 55 62 58 Q55 62 48 58 Q40 60 35 55 Q28 50 30 35"
                fill="#241F60"
                opacity="0.03"
              />

              {/* Connection lines from HQ */}
              <g ref={linesRef}>
                {globalLocations.slice(1).map((loc) => (
                  <line
                    key={loc.country}
                    className="connection-line"
                    x1={lahore.x}
                    y1={lahore.y}
                    x2={loc.x}
                    y2={loc.y}
                    stroke="#A50F15"
                    strokeWidth="0.3"
                    strokeDasharray="200"
                    opacity="0.6"
                  />
                ))}
              </g>

              {/* Location dots */}
              {globalLocations.map((loc, i) => (
                <g key={loc.country}>
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={i === 0 ? 2.5 : 1.8}
                    fill={i === 0 ? "#A50F15" : "#241F60"}
                  />
                  {i === 0 && (
                    <circle
                      cx={loc.x}
                      cy={loc.y}
                      r="4"
                      fill="none"
                      stroke="#A50F15"
                      strokeWidth="0.3"
                      opacity="0.5"
                    >
                      <animate
                        attributeName="r"
                        from="3"
                        to="8"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        from="0.5"
                        to="0"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                  <text
                    x={loc.x}
                    y={loc.y + 5}
                    textAnchor="middle"
                    fontSize="2.5"
                    fill="#121212"
                    fontWeight="600"
                  >
                    {loc.city}
                  </text>
                </g>
              ))}
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
