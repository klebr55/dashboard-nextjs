"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);
  const [nextMode, setNextMode] = useState<"light" | "dark">("dark");

  const handleToggle = () => {
    if (transitioningRef.current) {
      return;
    }

    const overlay = overlayRef.current;
    const button = buttonRef.current;

    if (!overlay || !button) {
      return;
    }

    const nextTheme: "light" | "dark" = isDark ? "light" : "dark";
    setNextMode(nextTheme);
    transitioningRef.current = true;

    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(centerX, window.innerWidth - centerX),
      Math.max(centerY, window.innerHeight - centerY),
    );

    const tl = gsap.timeline({
      onComplete: () => {
        transitioningRef.current = false;
      },
    });

    tl.set(overlay, {
      opacity: 1,
      clipPath: `circle(0px at ${centerX}px ${centerY}px)`,
    })
      .to(overlay, {
        clipPath: `circle(${radius}px at ${centerX}px ${centerY}px)`,
        duration: 0.55,
        ease: "power3.inOut",
      })
      .call(() => {
        setTheme(nextTheme);
      })
      .to(overlay, {
        opacity: 0,
        duration: 0.28,
        ease: "power2.out",
      });
  };

  return (
    <>
      <div
        ref={overlayRef}
        className={`pointer-events-none fixed inset-0 z-[70] opacity-0 ${nextMode === "dark" ? "bg-slate-950" : "bg-slate-50"}`}
      />

      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        aria-label="Alternar tema"
        className="group fixed bottom-24 right-4 z-[80] inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-gov-blue/60 bg-white/80 text-gov-blue shadow-[0_12px_28px_rgba(17,24,75,0.24)] backdrop-blur-md transition hover:scale-[1.04] hover:bg-blue-50/85 dark:border-slate-700 dark:bg-slate-900/75 dark:text-blue-200 dark:shadow-[0_12px_28px_rgba(2,6,23,0.52)] dark:hover:bg-slate-800/85 md:bottom-6 md:right-6"
      >
        <Sun
          size={18}
          className={`absolute transition-all duration-300 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
        />
        <Moon
          size={18}
          className={`absolute transition-all duration-300 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
        />
      </button>
    </>
  );
}
