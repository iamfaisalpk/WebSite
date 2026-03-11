import Image from "next/image";
import Link from "next/link";

import RoundArrow from "@/components/ui/RoundArrow";
import type { ImageAsset } from "@/lib/data";

type TeamCardProps = {
  name: string;
  role: string;
  image: ImageAsset;
  alt: string;
  href: string;
};

export default function TeamCard({
  name,
  role,
  image,
  alt,
  href,
}: TeamCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-w-[17.5rem] flex-1 flex-col bg-white text-ink shadow-[0_10px_28px_rgba(13,11,11,0.05)] transition-[transform,box-shadow] duration-700 [transition-timing-function:var(--ease-premium)] hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(13,11,11,0.12)] lg:min-w-[15.7rem]"
    >
      <div className="relative h-[24rem] overflow-hidden md:h-[30rem]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 70vw, 18rem"
          className="object-cover transition-transform duration-900 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex items-center justify-between gap-4 p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-[1.35rem] leading-[1.2] tracking-[-0.04em]">
            {name}
          </h3>
          <p className="text-[1rem] leading-[1.6] tracking-[-0.03em] text-muted">
            {role}
          </p>
        </div>
        <RoundArrow className="h-[3.25rem] w-[3.25rem] shrink-0" />
      </div>
    </Link>
  );
}
