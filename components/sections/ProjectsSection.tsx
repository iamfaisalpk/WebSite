"use client";

import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
  revealOnScroll,
} from "@/lib/animations";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealOnScroll("[data-projects-copy]", {
        trigger: sectionRef.current,
        start: "top 80%",
        y: 40,
        stagger: 0.08,
        duration: 1,
        ease: premiumEase,
      });

      gsap.fromTo(
        "[data-project-card]",
        {
          y: 38,
          autoAlpha: 0,
          scale: 1.02,
          clipPath: "inset(0 0 16% 0 round 1.8rem)",
        },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          clipPath: "inset(0 0 0% 0 round 1.8rem)",
          duration: 0.92,
          stagger: 0.08,
          ease: premiumEaseSoft,
          scrollTrigger: {
            trigger: "[data-projects-grid]",
            start: "top 82%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="bg-canvas py-[5.5rem] md:py-[7rem] xl:py-[8.5rem]"
    >
      <Container>
        <div className="mb-10 md:mb-14" data-projects-copy>
          <SectionHeader
            title={projects.title}
            description="A curated project listing area with generous image proportions, soft neutral spacing, and elevated editorial balance."
            className="max-w-[40rem]"
          />
        </div>

        <div
          data-projects-grid
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {projects.items.map((project) => (
            <div key={project.title} data-project-card>
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.image}
                alt={project.alt}
                href={project.href}
                className="rounded-[1.8rem]"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-12" data-projects-copy>
          <Button href={projects.cta.href} variant="surface">
            {projects.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
