"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import Container from "@/components/layout/Container";
import { projectArchiveItems, projectTabs } from "@/lib/data";
import { canAnimate, gsap, premiumEase, premiumEaseSoft, registerGsap, revealMask, revealOnScroll } from "@/lib/animations";
import { cn } from "@/lib/utils";

type ProjectTab = (typeof projectTabs)[number];

export default function ProjectsArchiveSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<ProjectTab>("All");

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") {
      return projectArchiveItems;
    }

    return projectArchiveItems.filter((item) => item.category === activeTab);
  }, [activeTab]);

  useEffect(() => {
    registerGsap();

    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const cleanup = [
      revealOnScroll("[data-project-archive-copy]", {
        trigger: sectionRef.current,
        start: "top 88%",
        y: 30,
        stagger: 0.06,
        duration: 0.9,
        ease: premiumEase,
      }),
    ];

    return () => {
      cleanup.forEach((item) => item?.revert?.());
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealMask("[data-project-archive-card]", {
        trigger: "[data-project-archive-grid]",
        start: "top 90%",
        y: 22,
        stagger: 0.06,
        duration: 0.82,
        ease: premiumEaseSoft,
        clipStart: "inset(0 0 16% 0 round 1.6rem)",
        clipEnd: "inset(0 0 0% 0 round 1.6rem)",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredProjects]);

  return (
    <section ref={sectionRef} className="bg-canvas pb-[6rem] md:pb-[7rem] xl:pb-[8rem]">
      <Container>
        <div className="mb-8 flex flex-wrap gap-3 md:mb-10" data-project-archive-copy>
          {projectTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-full px-4 py-2 text-sm tracking-[-0.03em] transition-all duration-300",
                activeTab === tab
                  ? "bg-ink text-white"
                  : "bg-white text-muted shadow-[0_8px_24px_rgba(13,11,11,0.06)] hover:text-ink",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div
          data-project-archive-grid
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <Link
              key={`${activeTab}-${project.title}`}
              href={project.href}
              data-project-archive-card
              className={cn(
                "group overflow-hidden rounded-[1.6rem] bg-white shadow-[var(--shadow-card)]",
                index % 5 === 0 ? "md:row-span-2" : "",
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden",
                  index % 5 === 0
                    ? "aspect-[0.78]"
                    : index % 3 === 0
                      ? "aspect-[0.95]"
                      : "aspect-[0.82]",
                )}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-[1.35rem] leading-[1.05] tracking-[-0.05em] text-ink md:text-[1.5rem]">
                  {project.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.65] tracking-[-0.03em] text-muted">
                  {project.category ?? "Project"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
