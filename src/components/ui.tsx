import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

/* ── Persimmon primary button ─────────────────────────────── */
export function PrimaryCTA({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-2 bg-persimmon text-forest",
        "px-7 py-3.5 text-base font-medium tracking-wide",
        "hover:bg-persimmon-deep transition-colors duration-200",
        className,
      )}
    >
      <span
        aria-hidden
        className="font-mono text-base inline-block w-0 overflow-hidden transition-all duration-200 group-hover:w-4 group-hover:mr-1"
      >
        →
      </span>
      <span>{children}</span>
    </Link>
  );
}

/* ── Underlined ghost link CTA ────────────────────────────── */
export function GhostCTA({
  href,
  children,
  light,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "underline-draw text-base",
        light ? "text-bone" : "text-ink",
      )}
    >
      {children} <span className="font-mono ml-1">→</span>
    </Link>
  );
}

/* ── Numbered editorial section label  ─ "01 — PROGRAMS" ─── */
export function SectionLabel({
  num,
  children,
  className,
}: {
  num?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={clsx(
        "font-mono text-xs uppercase tracking-[0.2em] text-persimmon",
        className,
      )}
    >
      {num ? `${num} — ` : ""}
      {children}
    </p>
  );
}

/* ── Print-on-wall photo frame ─────────────────────────────── */
export function FramedPhoto({
  src,
  alt,
  caption,
  ratio = "4/5",
  className,
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: "4/5" | "1/1" | "3/4" | "16/9";
  className?: string;
  priority?: boolean;
}) {
  const ratioClass = {
    "4/5": "aspect-[4/5]",
    "1/1": "aspect-square",
    "3/4": "aspect-[3/4]",
    "16/9": "aspect-video",
  }[ratio];

  return (
    <figure className={clsx("flex flex-col", className)}>
      <div className="frame-print w-full">
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={clsx("w-full h-full object-cover", ratioClass)}
          style={{ filter: "saturate(0.92) contrast(1.02)" }}
        />
      </div>
      {caption && (
        <figcaption className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-persimmon mt-4">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ── Hairline divider ─────────────────────────────────────── */
export function Hairline({
  className,
  light,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <hr
      className={clsx(
        "h-px w-full border-0",
        light ? "bg-[var(--color-border-dark)]" : "bg-[var(--color-border-light)]",
        className,
      )}
    />
  );
}

/* ── Big editorial section number  ─ "01" giant ──────────── */
export function BigNum({
  children,
  light,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={clsx(
        "font-display text-[3.5rem] md:text-[5rem] leading-none",
        light ? "text-bone/90" : "text-ink",
      )}
    >
      {children}
    </span>
  );
}
