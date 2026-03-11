"use client";

import { useEffect, useRef, useState } from "react";

import Accordion from "@/components/ui/Accordion";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { faqItems } from "@/lib/data";

type FAQSectionProps = {
  description?: string | null;
};

export default function FAQSection({ description }: FAQSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-faq-reveal]",
        { y: 34, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.82,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container className="max-w-[75rem]">
        <div className="mb-10 md:mb-12" data-faq-reveal>
          <SectionHeader
            title="Frequently asked questions"
            description={
              description === undefined
                ? "Answers to the most common questions in the same calm, minimal presentation style as the reference page."
                : description ?? undefined
            }
            className="max-w-[38rem]"
            titleClassName="max-w-[12ch]"
          />
        </div>

        <div data-faq-reveal className="overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-card)]">
          {faqItems.map((item, index) => (
            <Accordion
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              className={index === 0 ? "border-t-0" : undefined}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
