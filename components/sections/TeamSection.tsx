"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import TeamCard from "@/components/ui/TeamCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { teamIntro, teamMembers } from "@/lib/data";

type TeamSectionProps = {
  description?: string | null;
};

export default function TeamSection({ description }: TeamSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-team-reveal]",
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
      id="team"
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container>
        <div className="mb-10 md:mb-12" data-team-reveal>
          <SectionHeader
            title={teamIntro.title}
            description={
              description === undefined
                ? "Meet the people behind the editorial interior direction, sourcing, styling, and project coordination."
                : description ?? undefined
            }
            className="max-w-[38rem]"
          />
        </div>

        <div
          className="hide-scrollbar flex gap-4 overflow-x-auto pb-3 md:gap-5"
          data-team-reveal
        >
          {teamMembers.map((member) => (
            <TeamCard
              key={member.name}
              name={member.name}
              role={member.role}
              image={member.image}
              alt={member.alt}
              href={member.href}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
