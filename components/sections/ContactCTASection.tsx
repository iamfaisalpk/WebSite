"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import Container from "@/components/layout/Container";
import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
  revealMask,
  revealOnScroll,
} from "@/lib/animations";
import { contactCta } from "@/lib/data";

export default function ContactCTASection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealOnScroll("[data-cta-copy]", {
        trigger: sectionRef.current,
        start: "top 80%",
        y: 42,
        stagger: 0.08,
        duration: 0.98,
        ease: premiumEase,
      });

      revealMask("[data-cta-form]", {
        trigger: sectionRef.current,
        start: "top 80%",
        y: 24,
        duration: 1,
        ease: premiumEaseSoft,
      });

      gsap.fromTo(
        "[data-cta-bg]",
        { scale: 1.1, yPercent: -3 },
        {
          scale: 1,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-[7rem] text-white md:py-[8.5rem] xl:py-[10rem]"
    >
      <div data-cta-bg className="absolute inset-0">
        <Image
          src={contactCta.background}
          alt={contactCta.backgroundAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/52" />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-[54rem] text-center">
          <p
            data-cta-copy
            className="mb-4 text-[0.78rem] uppercase tracking-[0.22em] text-white/60"
          >
            Contact
          </p>
          <h2
            data-cta-copy
            className="text-[clamp(2.9rem,2rem+4vw,6rem)] leading-[0.94] tracking-[-0.08em]"
          >
            {contactCta.title}
          </h2>
          <p
            data-cta-copy
            className="mx-auto mt-5 max-w-[34rem] text-[1rem] leading-[1.7] tracking-[-0.03em] text-white/78 md:text-[1.08rem]"
          >
            {contactCta.description}
          </p>

          <form
            onSubmit={handleSubmit}
            data-cta-form
            className="mx-auto mt-9 flex max-w-[36rem] flex-col gap-3 rounded-[1.75rem] bg-white p-3 text-ink shadow-[var(--shadow-soft)] sm:flex-row"
          >
            <label htmlFor="contact-email" className="sr-only">
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder={contactCta.placeholder}
              className="h-14 flex-1 rounded-full border border-black/10 bg-transparent px-5 text-[1rem] outline-none placeholder:text-muted focus:border-black/25"
            />
            <button
              type="submit"
              className="h-14 rounded-full bg-ink px-7 text-[1rem] tracking-[-0.03em] text-white transition-colors duration-300 hover:bg-black/88"
            >
              Send
            </button>
          </form>

          <p
            data-cta-copy
            className="mt-4 min-h-[1.5rem] text-[0.95rem] leading-[1.6] text-white/70"
            aria-live="polite"
          >
            {submitted
              ? "Thanks. Your message has been captured."
              : "We respect your inbox and only send useful updates."}
          </p>
        </div>
      </Container>
    </section>
  );
}
