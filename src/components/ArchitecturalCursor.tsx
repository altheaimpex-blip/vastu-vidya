"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "pointer" | "explore" | "text";

export function ArchitecturalCursor() {
  const reticleRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const active = mqDesktop.matches && !mqReduced.matches;
      setEnabled(active);
      if (active) {
        document.body.classList.add("arch-cursor-enabled");
      } else {
        document.body.classList.remove("arch-cursor-enabled");
      }
    };

    updateAvailability();
    mqDesktop.addEventListener("change", updateAvailability);
    mqReduced.addEventListener("change", updateAvailability);

    return () => {
      document.body.classList.remove("arch-cursor-enabled");
      mqDesktop.removeEventListener("change", updateAvailability);
      mqReduced.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-cursor='explore']")) {
        setMode("explore");
      } else if (target.closest("input, textarea, [contenteditable='true']")) {
        setMode("text");
      } else if (target.closest("a, button, [role='button'], select")) {
        setMode("pointer");
      } else {
        setMode("default");
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      curX += (mouseX - curX) * 0.24;
      curY += (mouseY - curY) * 0.24;

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const sizeClass =
    mode === "explore"
      ? "w-[72px] h-[72px] -ml-[36px] -mt-[36px]"
      : mode === "pointer"
        ? "w-[36px] h-[36px] -ml-[18px] -mt-[18px] rotate-45"
        : mode === "text"
          ? "w-[8px] h-[8px] -ml-[4px] -mt-[4px]"
          : "w-[28px] h-[28px] -ml-[14px] -mt-[14px]";

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:flex items-center justify-center transition-[width,height,margin,opacity,transform] duration-200 ease-out ${sizeClass} ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {mode === "explore" ? (
        <div className="w-full h-full rounded-full border border-[#141414] bg-[#141414]/90 text-white flex items-center justify-center">
          <span className="text-[9px] font-semibold tracking-[0.18em] uppercase">
            + Explore
          </span>
        </div>
      ) : mode === "text" ? (
        <div className="w-2 h-2 rounded-full bg-[#C85A17]" />
      ) : (
        <div className="relative w-full h-full">
          {/* 4 architectural drafting corner brackets */}
          <span
            className={`absolute top-0 left-0 w-2 h-2 border-t border-l transition-colors ${
              mode === "pointer" ? "border-[#C85A17]" : "border-[#141414]"
            }`}
          />
          <span
            className={`absolute top-0 right-0 w-2 h-2 border-t border-r transition-colors ${
              mode === "pointer" ? "border-[#C85A17]" : "border-[#141414]"
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l transition-colors ${
              mode === "pointer" ? "border-[#C85A17]" : "border-[#141414]"
            }`}
          />
          <span
            className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-colors ${
              mode === "pointer" ? "border-[#C85A17]" : "border-[#141414]"
            }`}
          />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[#C85A17]" />
        </div>
      )}
    </div>
  );
}
