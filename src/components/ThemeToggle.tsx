"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setReady(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <button
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-10 w-[58px] shrink-0 items-center rounded-full border border-rule bg-paper-soft/70 px-1 transition-colors duration-300 hover:border-accent dark:border-rule-dark dark:bg-night-soft min-[420px]:h-11 min-[420px]:w-[68px]"
    >
      <span aria-hidden className={`absolute left-2.5 text-[13px] transition-all duration-300 ${dark ? "rotate-45 opacity-35" : "rotate-0 text-accent opacity-100"}`}>☀</span>
      <span aria-hidden className={`absolute right-2.5 text-[13px] transition-all duration-300 ${dark ? "rotate-0 text-accent opacity-100" : "-rotate-45 opacity-35"}`}>☾</span>
      <span
        aria-hidden
        className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-paper text-[13px] shadow-sm ring-1 ring-rule transition-all duration-[380ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] dark:bg-night dark:ring-rule-dark min-[420px]:h-8 min-[420px]:w-8 min-[420px]:text-[14px] ${
          ready && dark ? "translate-x-[22px] min-[420px]:translate-x-[26px]" : "translate-x-0"
        }`}
      >
        <span className={`inline-block transition-all duration-[380ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${dark ? "rotate-[360deg]" : "rotate-0"}`}>
          {dark ? "☾" : "☀"}
        </span>
      </span>
    </button>
  );
}
