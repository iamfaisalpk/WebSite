import Image from "next/image";
import Link from "next/link";

import RoundArrow from "@/components/ui/RoundArrow";
import type { ImageAsset } from "@/lib/data";

type BlogCardProps = {
  date: string;
  title: string;
  readTime: string;
  image: ImageAsset;
  alt: string;
  href: string;
};

export default function BlogCard({
  date,
  title,
  readTime,
  image,
  alt,
  href,
}: BlogCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col bg-white text-ink shadow-[0_10px_28px_rgba(13,11,11,0.05)] transition-[transform,box-shadow] duration-700 [transition-timing-function:var(--ease-premium)] hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(13,11,11,0.12)]"
    >
      <div className="relative h-[18rem] overflow-hidden md:h-[23rem]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-900 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-8">
        <p className="text-[1rem] leading-[1.6] tracking-[-0.03em] text-muted">
          {date}
        </p>
        <h3 className="text-[1.5rem] leading-[1.2] tracking-[-0.04em]">
          {title}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-4 pt-2">
          <p className="text-[1rem] leading-[1.6] tracking-[-0.03em] text-muted">
            {readTime}
          </p>
          <RoundArrow className="h-[3.25rem] w-[3.25rem] shrink-0" />
        </div>
      </div>
    </Link>
  );
}
