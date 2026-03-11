import { cn } from "@/lib/utils";

type RoundArrowProps = {
  className?: string;
  inverse?: boolean;
};

export default function RoundArrow({
  className,
  inverse = false,
}: RoundArrowProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[3.875rem] w-[3.875rem] items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 [transition-timing-function:var(--ease-premium)] group-hover:translate-x-0.5",
        inverse
          ? "bg-white text-ink"
          : "bg-surface text-ink group-hover:bg-ink group-hover:text-white",
        className,
      )}
      aria-hidden="true"
    >
      <svg
        width="8"
        height="12"
        viewBox="0 0 8 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-3 w-2 transition-transform duration-500 [transition-timing-function:var(--ease-premium)] group-hover:translate-x-0.5"
      >
        <path
          d="M1.5 11L6.5 6L1.5 1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
