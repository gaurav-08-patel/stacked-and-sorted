"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ShareButton({ title, url }: { title: string; url: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { setCanNativeShare(typeof navigator !== "undefined" && "share" in navigator); }, []);

  const close = useCallback(() => {
    setOpen(false);
    setCopied(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close]);

  const enc = encodeURIComponent;
  const options = [
    { name: "WhatsApp", icon: "/social-icons/whatsapp.svg", href: `https://wa.me/?text=${enc(`${title} — ${url}`)}` },
    { name: "Facebook", icon: "/social-icons/facebook.svg", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { name: "X (Twitter)", icon: "/social-icons/x.svg", href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}` },
    { name: "Telegram", icon: "/social-icons/telegram.svg", href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}` },
    { name: "LinkedIn", icon: "/social-icons/linkedin.svg", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "Email", icon: "/social-icons/email.svg", href: `mailto:?subject=${enc(title)}&body=${enc(`I thought you'd like this post from Stacked & Sorted:\n\n${title}\n${url}`)}` },
  ];

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(url); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nativeShare = async () => {
    try { await navigator.share({ title, url }); } catch { /* user cancelled */ }
  };

  const rowClass = "group flex min-h-12 w-full items-center justify-between px-1 py-3 text-left text-[16px] transition-colors hover:text-accent";

  return (
    <>
      <button ref={triggerRef} onClick={() => setOpen(true)} aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 font-medium text-ink transition-colors hover:text-accent dark:text-cream">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Share
      </button>

      {open && (
        <div className="overlay-in fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-[2px] sm:items-center sm:px-4"
          onClick={close} role="dialog" aria-modal="true" aria-labelledby="share-title">
          <div ref={dialogRef} onClick={(e) => e.stopPropagation()}
            className="dialog-in max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-rule bg-paper p-6 shadow-2xl dark:border-rule-dark dark:bg-night-soft sm:rounded-3xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="share-title" className="font-serif text-[26px] font-semibold leading-tight">
                  Share this post<span className="text-accent">.</span>
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-ink-soft dark:text-cream-soft">{title}</p>
              </div>
              <button ref={closeRef} onClick={close} aria-label="Close share dialog"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rule transition-colors hover:border-accent hover:text-accent dark:border-rule-dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="mt-4 divide-y divide-rule border-y border-rule dark:divide-rule-dark dark:border-rule-dark">
              {options.map((o) => (
                <a key={o.name} href={o.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                  <span className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.icon} alt="" aria-hidden width={24} height={24} className={`h-6 w-6 shrink-0 ${o.name.startsWith("X ") ? "dark:invert" : ""}`} />
                    {o.name}
                  </span>
                  <span className="arrow-nudge text-accent" aria-hidden>→</span>
                </a>
              ))}
              <button onClick={copyLink} className={rowClass} aria-live="polite">
                <span className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/social-icons/instagram.svg" alt="" aria-hidden width={24} height={24} className="h-6 w-6 shrink-0" />
                  <span>Instagram <span className="text-sm text-ink-soft dark:text-cream-soft">(copy link, paste in app)</span></span>
                </span>
                <span className="text-sm font-medium text-accent">{copied ? "✓ Copied" : "Copy"}</span>
              </button>
              {canNativeShare && (
                <button onClick={nativeShare} className={rowClass}>
                  <span className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/social-icons/more.svg" alt="" aria-hidden width={24} height={24} className="h-6 w-6 shrink-0" />
                    More options…
                  </span>
                  <span className="arrow-nudge text-accent" aria-hidden>→</span>
                </button>
              )}
            </div>

            <button onClick={copyLink}
              className={`mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full font-medium transition-colors ${
                copied ? "bg-ink text-paper dark:bg-cream dark:text-night" : "bg-accent text-paper hover:opacity-90"
              }`}>
              {copied ? "✓ Link copied" : "Copy link"}
            </button>
            <p className="mt-3 truncate text-center text-xs text-ink-soft dark:text-cream-soft">{url}</p>
          </div>
        </div>
      )}
    </>
  );
}
