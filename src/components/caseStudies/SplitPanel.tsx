import Image from "next/image";
import type { ReactNode } from "react";

/** The blue panel behind a case study: the result on the left, the industry on the right. */
export function SplitPanel({ left, right, sizes, className = "" }: { left: ReactNode; right: ReactNode; sizes: string; className?: string }) {
  return (
    <span className={`relative isolate grid grid-cols-2 overflow-hidden bg-linear-to-br from-primary to-blue text-center text-white ${className}`}>
      <Image src="/about/banner.webp" alt="" fill sizes={sizes} className="-z-10 object-cover opacity-30" />
      <span className="flex items-center justify-center border-r-2 border-secondary">{left}</span>
      <span className="flex items-center justify-center">{right}</span>
    </span>
  );
}
