import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export default function Container({
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[81.25rem] px-5 md:px-5 xl:px-[4.375rem]",
        className,
      )}
      {...props}
    />
  );
}
