import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "light" | "outlineLight" | "surface" | "dark";
  className?: string;
};

const variants = {
  light:
    "bg-white text-ink shadow-soft hover:bg-[#f8f4ef] focus-visible:bg-[#f8f4ef]",
  outlineLight:
    "border border-white/20 bg-white/5 text-white hover:border-white hover:bg-white hover:text-ink focus-visible:border-white focus-visible:bg-white focus-visible:text-ink",
  surface:
    "border border-black/10 bg-white text-ink shadow-[0_8px_28px_rgba(13,11,11,0.08)] hover:bg-[#f8f4ef] focus-visible:bg-[#f8f4ef]",
  dark:
    "bg-ink text-white hover:bg-black/88 focus-visible:bg-black/88",
};

export default function Button({
  href,
  children,
  variant = "light",
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center rounded-full px-7 py-[0.95rem] text-[1rem] leading-[1.2] tracking-[-0.03em] transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
        variants[variant],
        className,
      )}
    >
      <span className="text-slide">
        <span className="text-slide-track">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      </span>
    </Link>
  );
}
