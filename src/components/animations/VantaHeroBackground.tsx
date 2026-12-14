"use client";

import { useEffect, useRef } from "react";

interface VantaHeroBackgroundProps {
  effect?: "net" | "waves";
  className?: string;
}

export function VantaHeroBackground({
  effect = "net",
  className = "",
}: VantaHeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let vantaEffect: { destroy: () => void } | null = null;
    let isMounted = true;

    async function initVanta() {
      try {
        const THREE = await import("three");
        if (!isMounted || !el) return;

        if (effect === "waves") {
          const VANTA_WAVES = (await import("vanta/dist/vanta.waves.min")).default;
          if (!isMounted) return;
          vantaEffect = VANTA_WAVES({
            el,
            THREE,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x161616,
            shininess: 35.0,
            waveHeight: 14.0,
            waveSpeed: 0.65,
            zoom: 0.85,
          });
        } else {
          const VANTA_NET = (await import("vanta/dist/vanta.net.min")).default;
          if (!isMounted) return;
          vantaEffect = VANTA_NET({
            el,
            THREE,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0xbe3144,
            backgroundColor: 0x111111,
            points: 9.0,
            maxDistance: 21.0,
            spacing: 17.0,
          });
        }
      } catch {
        // Fallback cleanly to CSS dark gradient if WebGL is unavailable
      }
    }

    initVanta();

    return () => {
      isMounted = false;
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [effect]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-[#111111] ${className}`}
    />
  );
}
