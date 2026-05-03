import { SectionLabel } from "@/components/ui";
import type { ReactNode } from "react";

export function PageHero({
  num,
  eyebrow,
  title,
  intro,
}: {
  num?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section className="relative bg-forest text-bone grain overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 pt-20 md:pt-28 pb-20 md:pb-24">
        <SectionLabel num={num}>{eyebrow}</SectionLabel>
        <h1 className="font-display text-bone mt-6 leading-[0.98] tracking-[-0.02em] text-[3rem] sm:text-[4rem] md:text-[5.5rem] max-w-[18ch]">
          {title}
        </h1>
        {intro && (
          <p className="text-bone-soft mt-8 text-lg md:text-xl max-w-[58ch] leading-[1.55]">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
