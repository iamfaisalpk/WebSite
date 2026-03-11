"use client";

import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/utils";

type AccordionProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
};

export default function Accordion({
  question,
  answer,
  isOpen,
  onToggle,
  className,
}: AccordionProps) {
  return (
    <div className={cn("border-t border-black/12", className)}>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 px-5 py-8 text-left md:px-[4.375rem]"
        aria-expanded={isOpen}
      >
        <span className="text-[clamp(1.25rem,1.05rem+0.8vw,1.5rem)] leading-[1.2] tracking-[-0.04em] text-ink">
          {question}
        </span>
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-surface">
          <span className="absolute h-px w-4 bg-ink" />
          <motion.span
            animate={isOpen ? { rotate: 90, opacity: 0 } : { rotate: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-4 w-px bg-ink"
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-8 md:px-[4.375rem]">
              <div className="max-w-[45rem] text-[1rem] leading-[1.7] tracking-[-0.03em] text-muted">
                {answer}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
