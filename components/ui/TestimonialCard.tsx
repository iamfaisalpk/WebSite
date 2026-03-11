import Image, { type StaticImageData } from "next/image";

type TestimonialCardProps = {
  quote: string;
  author: string;
  starsImage: StaticImageData;
};

export default function TestimonialCard({
  quote,
  author,
  starsImage,
}: TestimonialCardProps) {
  return (
    <article className="flex flex-col gap-6 bg-white p-8 shadow-[0_10px_28px_rgba(13,11,11,0.05)]">
      <Image
        src={starsImage}
        alt="Five star rating"
        className="h-auto w-[6rem]"
        sizes="96px"
      />
      <p className="text-[1rem] leading-[1.6] tracking-[-0.03em] text-muted">
        {quote}
      </p>
      <p className="text-[1rem] leading-[1.6] tracking-[-0.03em] text-ink">
        {author}
      </p>
    </article>
  );
}
