"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { ImageAsset } from "@/lib/data";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { cn } from "@/lib/utils";

type LogoItem = {
  name: string;
  src: ImageAsset;
};

type MarqueeLogosProps = {
  logos: LogoItem[];
  className?: string;
};

export default function MarqueeLogos({
  logos,
  className,
}: MarqueeLogosProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!trackRef.current || !canAnimate()) {
      return;
    }

    const animation = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 34,
      ease: "none",
      repeat: -1,
    });

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <div className={cn("marquee-mask overflow-hidden", className)}>
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((duplicate) => (
          <ul
            key={duplicate}
            className="flex shrink-0 items-center gap-[2.2rem] pr-[2.2rem] md:gap-[3.75rem] md:pr-[3.75rem]"
            aria-hidden={duplicate === 1}
          >
            {logos.map((logo) => (
              <li
                key={`${duplicate}-${logo.name}`}
                className="flex h-[1.55rem] items-center md:h-[2.1875rem]"
              >
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  className="h-full w-auto object-contain opacity-95"
                  sizes="(max-width: 768px) 110px, 140px"
                  priority={duplicate === 0}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
