"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * React Bits - BlurText / SplitText style staggered GSAP word reveal
 */
export function BlurText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const words = containerRef.current.querySelectorAll(".rb-word");
      gsap.fromTo(
        words,
        { opacity: 0, y: 22, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.055,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <span ref={containerRef} className={cn("inline-flex flex-wrap gap-x-[0.26em]", className)}>
      {text.split(" ").map((word, idx) => (
        <span key={`${word}-${idx}`} className="rb-word inline-block will-change-transform">
          {word}
        </span>
      ))}
    </span>
  );
}

/**
 * React Bits - SpotlightCard with cursor-following radial sheen
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(190, 49, 68, 0.16)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "relative overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow duration-300 hover:shadow-xl",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * React Bits - ShinyButton micro-interaction CTA
 */
export function ShinyButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#be3144] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#a62839] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shiny-sweep" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

/**
 * React Bits / GSAP - AnimatedCounter for metrics & KPIs
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!numRef.current) return;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: value,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: numRef.current,
          start: "top 92%",
          once: true,
        },
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent = `${prefix}${Math.round(counter.val).toLocaleString("en-IN")}${suffix}`;
          }
        },
      });
    },
    { dependencies: [value, prefix, suffix] }
  );

  return (
    <span ref={numRef} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

/**
 * GSAP ScrollTrigger section reveal wrapper
 */
export function ScrollReveal({
  children,
  className,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
