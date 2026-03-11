"use client";

import { cn } from "@/lib/utils";

type ServiceCardProps = {
  title: string;
  isActive: boolean;
  onActivate: () => void;
};

export default function ServiceCard({
  title,
  isActive,
  onActivate,
}: ServiceCardProps) {
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      className={cn(
        "group flex w-full items-center justify-between border-t border-black/10 px-6 py-8 text-left transition-[background-color,transform] duration-500 [transition-timing-function:var(--ease-premium)] md:px-8 md:py-[2.81rem]",
        isActive ? "bg-surface" : "bg-transparent hover:bg-black/[0.03]",
      )}
    >
      <span className="text-[clamp(1.8rem,1.4rem+1.35vw,2.25rem)] leading-[1.1] tracking-[-0.04em] text-ink transition-transform duration-500 [transition-timing-function:var(--ease-premium)] group-hover:translate-x-1">
        {title}
      </span>
      <span
        className={cn(
          "h-2.5 w-2.5 rounded-full transition-all duration-500 [transition-timing-function:var(--ease-premium)]",
          isActive ? "bg-accent-red scale-100" : "bg-black/12 scale-75",
        )}
      />
    </button>
  );
}
