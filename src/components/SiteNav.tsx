"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";

const navLinks = [
  { href: "/about", label: "About", num: "01" },
  { href: "/programs", label: "Programs", num: "02" },
  { href: "/curriculum", label: "Curriculum", num: "03" },
  { href: "/a-day", label: "A Day", num: "04" },
  { href: "/tuition", label: "Tuition", num: "05" },
  { href: "/blog", label: "Journal", num: "06" },
  { href: "/contact", label: "Contact", num: "07" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-30 transition-colors",
        "bg-forest/92 backdrop-blur-md text-bone",
        scrolled && "border-b border-[var(--color-border-dark)]",
      )}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-2xl md:text-[1.6rem] tracking-[-0.02em] leading-none"
        >
          Little Compass
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {navLinks.slice(0, 6).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="underline-draw text-bone/85 hover:text-bone"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:+15555550101"
            className="font-mono text-xs uppercase tracking-widest text-bone-soft hover:text-bone"
          >
            (555) 555-0101
          </a>
          <Link
            href="/tour"
            className="bg-persimmon text-forest px-5 py-2.5 text-sm font-medium hover:bg-persimmon-deep transition-colors"
          >
            Schedule a Tour
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-persimmon p-2 -mr-2"
        >
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
            <path d="M0 1h22M0 13h22" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={clsx(
          "md:hidden fixed inset-0 z-40 bg-forest text-bone transition-opacity duration-200",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        <div className="flex items-center justify-between h-16 px-6">
          <span className="font-display text-2xl">Little Compass</span>
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="text-persimmon p-2 -mr-2"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M2 2l18 18M20 2L2 20" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <nav className="px-6 mt-6 flex flex-col gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 text-3xl font-display"
            >
              <span className="font-mono text-xs text-persimmon uppercase tracking-widest min-w-[2rem]">
                {l.num}
              </span>
              <span>{l.label}</span>
            </Link>
          ))}
          <Link
            href="/tour"
            onClick={() => setOpen(false)}
            className="mt-8 bg-persimmon text-forest text-center py-4 text-base font-medium tracking-wide"
          >
            Schedule a Tour
          </Link>
        </nav>
      </div>
    </header>
  );
}
