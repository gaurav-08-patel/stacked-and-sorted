"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ShimmerImage from "@/components/ShimmerImage";

// Enlargeable image for charts, graphs and images with text to read.
// Normal context images do not use this component.
// No npm library: plain React state + CSS transform (scale/translate).
export default function PreviewImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const pinch = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const clamp = (v: number) => Math.min(4, Math.max(1, v));
  const zoom = useCallback((next: number) => {
    const s = clamp(next);
    setScale(s);
    if (s === 1) setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "+" || e.key === "=") zoom(scale + 0.25);
      if (e.key === "-") zoom(scale - 0.25);
      if (e.key === "0") zoom(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, scale, zoom]);

  async function download() {
    try {
      const res = await fetch(src);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = (alt || "stacked-and-sorted-image").slice(0, 60).replace(/[^\w-]+/g, "-") + ".png";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      window.open(src, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <figure className="my-8">
      <button
        type="button"
        onClick={() => { setOpen(true); zoom(1); }}
        aria-label={`Enlarge image: ${alt}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ShimmerImage src={src} alt={alt} width={1100} height={650}
          sizes="(max-width: 800px) calc(100vw - 40px), 740px"
          className="w-full rounded-2xl object-cover" />
        <span className="absolute right-3 top-3 flex min-h-11 items-center gap-1.5 rounded-full bg-ink/85 px-3.5 text-[13px] font-semibold text-paper shadow-sm backdrop-blur transition-transform group-hover:scale-105 dark:bg-cream/90 dark:text-night">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
          Tap to enlarge
        </span>
      </button>
      {caption && (
        <figcaption className="mt-3 text-sm text-ink-soft dark:text-cream-soft">
          {caption}{" "}
          <span className="font-medium text-accent">Tap the image to enlarge, zoom and download.</span>
        </figcaption>
      )}

      {open && (
        <div role="dialog" aria-modal="true" aria-label={alt}
          className="overlay-in fixed inset-0 z-50 flex flex-col bg-night/95 backdrop-blur-sm"
          onClick={() => setOpen(false)}>
          <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-5"
            onClick={(e) => e.stopPropagation()}>
            <p className="min-w-0 truncate text-sm text-cream-soft">{caption || alt}</p>
            <div className="flex shrink-0 items-center gap-1.5">
              <button type="button" aria-label="Zoom out" onClick={() => zoom(scale - 0.25)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-night-soft text-xl text-cream hover:text-accent">−</button>
              <span className="w-14 text-center text-sm font-medium text-cream">{Math.round(scale * 100)}%</span>
              <button type="button" aria-label="Zoom in" onClick={() => zoom(scale + 0.25)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-night-soft text-xl text-cream hover:text-accent">+</button>
              <button type="button" onClick={download}
                className="flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-paper hover:opacity-90">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" /></svg>
                Download
              </button>
              <button ref={closeRef} type="button" aria-label="Close preview" onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-night-soft text-lg text-cream hover:text-accent">✕</button>
            </div>
          </div>

          <div className="relative flex-1 touch-none overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => zoom(scale - Math.sign(e.deltaY) * 0.15)}
            onDoubleClick={() => zoom(scale > 1 ? 1 : 2)}
            onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }; }}
            onPointerMove={(e) => {
              if (!drag.current || scale === 1) return;
              setOffset({ x: drag.current.ox + e.clientX - drag.current.x, y: drag.current.oy + e.clientY - drag.current.y });
            }}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
            onTouchMove={(e) => {
              if (e.touches.length !== 2) return;
              const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
              if (pinch.current) zoom(scale * (d / pinch.current));
              pinch.current = d;
            }}
            onTouchEnd={() => { pinch.current = null; }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} draggable={false}
              className={`absolute inset-0 m-auto max-h-full max-w-full select-none rounded-lg object-contain ${scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
              style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`, transition: drag.current ? "none" : "transform 200ms ease-out" }} />
          </div>
          <p className="px-4 pb-4 text-center text-xs text-cream-soft">
            Pinch, scroll or use + / − to zoom · drag to move · double-tap to reset · Esc to close
          </p>
        </div>
      )}
    </figure>
  );
}
