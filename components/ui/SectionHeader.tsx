import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  light?: boolean;
};

export default function SectionHeader({
  title,
  description,
  className,
  titleClassName,
  descriptionClassName,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h2
        className={cn(
          "max-w-[12ch] text-[clamp(2.4rem,1.95rem+2.2vw,4.375rem)] leading-[1.02] tracking-[-0.06em]",
          light ? "text-white" : "text-ink",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-[28rem] text-[1rem] leading-[1.6] tracking-[-0.03em]",
            light ? "text-white/80" : "text-muted",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
