"use client";

import { useEffect, useMemo, useRef } from "react";

import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { testimonials, testimonialsIntro } from "@/lib/data";

function splitColumns() {
  const left = testimonials.filter((_, index) => index % 2 === 0);
  const right = testimonials.filter((_, index) => index % 2 === 1);

  return {
    left,
    right,
  };
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const columns = useMemo(() => splitColumns(), []);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const loops: gsap.core.Tween[] = [];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-testimonials-reveal]",
        { y: 34, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        },
      );

      if (window.matchMedia("(min-width: 1024px)").matches) {
        const createLoop = (
          element: HTMLDivElement,
          duration: number,
          reverse = false,
        ) => {
          const distance = element.scrollHeight / 2;

          gsap.set(element, {
            y: reverse ? -distance : 0,
          });

          return gsap.to(element, {
            y: reverse ? 0 : -distance,
            ease: "none",
            duration,
            repeat: -1,
          });
        };

        if (leftRef.current) {
          loops.push(createLoop(leftRef.current, 32));
        }

        if (rightRef.current) {
          loops.push(createLoop(rightRef.current, 30, true));
        }
      }
    }, sectionRef);

    return () => {
      loops.forEach((loop) => loop.kill());
      ctx.revert();
    };
  }, [columns]);

  return (
    <section
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-8">
          <div className="lg:sticky lg:top-[8rem] lg:self-start" data-testimonials-reveal>
            <SectionHeader
              title={testimonialsIntro.title}
              description={testimonialsIntro.description}
              className="max-w-[30rem]"
            />
          </div>

          <div className="relative">
            <div className="mask-fade-y hidden h-[56rem] grid-cols-2 gap-5 overflow-hidden lg:grid">
              <div className="overflow-hidden">
                <div ref={leftRef} className="flex flex-col gap-5">
                  {[...columns.left, ...columns.left].map((item, index) => (
                    <TestimonialCard
                      key={`${item.author}-${index}`}
                      quote={item.quote}
                      author={item.author}
                      starsImage={testimonialsIntro.icon}
                    />
                  ))}
                </div>
              </div>
              <div className="overflow-hidden">
                <div ref={rightRef} className="flex flex-col gap-5">
                  {[...columns.right, ...columns.right].map((item, index) => (
                    <TestimonialCard
                      key={`${item.author}-${index}`}
                      quote={item.quote}
                      author={item.author}
                      starsImage={testimonialsIntro.icon}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:hidden" data-testimonials-reveal>
              {testimonials.slice(0, 6).map((item) => (
                <TestimonialCard
                  key={item.author}
                  quote={item.quote}
                  author={item.author}
                  starsImage={testimonialsIntro.icon}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
