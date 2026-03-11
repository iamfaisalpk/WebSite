import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ProjectCardProps = {
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  href: string;
  className?: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  alt,
  href,
  className,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group block h-full overflow-hidden bg-white text-ink shadow-[0_12px_35px_rgba(13,11,11,0.06)] transition-[transform,box-shadow] duration-700 [transition-timing-function:var(--ease-premium)] hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(13,11,11,0.12)]",
        className,
      )}
    >
      <div className="relative h-[20rem] overflow-hidden md:h-[24rem] xl:h-[28rem]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-900 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-col gap-2 p-8">
        <h3 className="text-[1.5rem] leading-[1.2] tracking-[-0.04em]">
          {title}
        </h3>
        <p className="text-[1rem] leading-[1.6] tracking-[-0.03em] text-muted">
          {description}
        </p>
      </div>
    </Link>
  );
}
