"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function FloatingTourBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/tour")) return null;

  return (
    <div className="floating-cta md:hidden">
      <Link
        href="/tour"
        className="block w-full bg-persimmon text-forest text-center py-3 text-sm font-medium tracking-wide"
      >
        Schedule a Tour
      </Link>
    </div>
  );
}
