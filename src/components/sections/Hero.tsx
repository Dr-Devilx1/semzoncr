"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMagneticButton } from "@/hooks/useMagneticButton";
import { company } from "@/data/company";

function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const gears = Array.from({ length: 6 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 30 + Math.random() * 60,
      teeth: 8 + Math.floor(Math.random() * 8),
      speed: (Math.random() > 0.5 ? 1 : -1) * (0.002 + Math.random() * 0.003),
      opacity: 0.03 + Math.random() * 0.05,
    }));

    const drawGear = (
      x: number,
      y: number,
      radius: number,
      teeth: number,
      rotation: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.strokeStyle = `rgba(36, 31, 96, ${opacity})`;
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.7, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < teeth; i++) {
        const angle = (i / teeth) * Math.PI * 2;
        const innerR = radius * 0.7;
        const outerR = radius;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * innerR, Math.sin(angle) * innerR);
        ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 1;

      gears.forEach((gear) => {
        drawGear(
          gear.x + Math.sin(time * 0.001 + gear.x) * 20,
          gear.y + Math.cos(time * 0.001 + gear.y) * 15,
          gear.radius,
          gear.teeth,
          time * gear.speed,
          gear.opacity
        );
      });

      // Grid lines
      ctx.strokeStyle = "rgba(36, 31, 96, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 80;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const magneticRef = useMagneticButton(0.25);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-badge", { opacity: 0, y: 30, duration: 0.8, delay: 0.3 });
      gsap.from(".hero-title-line", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.15,
        delay: 0.5,
        ease: "power3.out",
      });
      gsap.from(".hero-sub", { opacity: 0, y: 30, duration: 0.8, delay: 1.1 });
      gsap.from(".hero-cta", { opacity: 0, y: 30, duration: 0.8, delay: 1.3 });
      gsap.from(".hero-scroll", { opacity: 0, duration: 0.8, delay: 1.8 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
      aria-label="Hero"
    >
      <HeroBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-light-bg/50 via-transparent to-white pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-wide relative z-10 pt-32 pb-20">
        <div className="max-w-5xl">
          <div className="hero-badge inline-flex items-center gap-3 mb-8">
            <Image
              src="/logo.svg"
              alt=""
              width={120}
              height={24}
              className="h-6 w-auto opacity-80"
              aria-hidden="true"
            />
            <span className="h-4 w-px bg-border" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Since {company.founded} · {company.location}
            </span>
          </div>

          <h1 className="heading-display text-primary mb-8">
            <span className="hero-title-line block">Engineering</span>
            <span className="hero-title-line block">
              Tomorrow&apos;s{" "}
              <span className="text-gradient">Industrial</span>
            </span>
            <span className="hero-title-line block">Excellence</span>
          </h1>

          <p className="hero-sub text-lg md:text-xl text-muted max-w-2xl leading-relaxed mb-10">
            Precision machinery, automation systems, and turnkey industrial
            solutions — engineered in Lahore, deployed across Pakistan, China,
            UAE, and Afghanistan.
          </p>

          <div className="hero-cta flex flex-wrap gap-4">
            <Link
              href="#contact"
              ref={magneticRef}
              className="magnetic-btn inline-flex items-center justify-center gap-2 h-14 px-10 text-base font-semibold rounded-full bg-primary text-white hover:bg-primary-light shadow-lg shadow-primary/20 transition-all duration-300 group"
            >
              Start Your Project
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">View Our Work</Link>
            </Button>
          </div>
        </div>

        <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
