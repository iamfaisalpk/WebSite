"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import Container from "@/components/layout/Container";
import RoundArrow from "@/components/ui/RoundArrow";
import {
  canAnimate,
  gsap,
  premiumEase,
  premiumEaseSoft,
  registerGsap,
  revealOnScroll,
} from "@/lib/animations";
import { footerData } from "@/lib/data";

function SocialIcon({ label }: { label: string }) {
  if (label === "LinkedIn") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
      >
        <path
          d="M5.80527 17H2.2808V5.64997H5.80527V17ZM4.04114 4.10172C2.91413 4.10172 2 3.16822 2 2.04118C2 0.914144 2.91413 0 4.04114 0C5.16815 0 6.08228 0.914144 6.08228 2.04118C6.08228 3.16822 5.16777 4.10172 4.04114 4.10172ZM18.9962 17H15.4793V11.4749C15.4793 10.1581 15.4528 8.46945 13.6469 8.46945C11.8145 8.46945 11.5337 9.90006 11.5337 11.38V17H8.01299V5.64997H11.3933V7.19822H11.4426C11.9131 6.30646 13.0625 5.36537 14.7773 5.36537C18.3443 5.36537 19 7.7143 19 10.7653V17H18.9962Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (label === "Twitter") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
      >
        <path
          d="M17.9441 5.92613C17.9568 6.10379 17.9568 6.28148 17.9568 6.45914C17.9568 11.8779 13.8325 18.1216 6.29441 18.1216C3.97207 18.1216 1.81473 17.4489 0 16.2815C0.329961 16.3195 0.647187 16.3322 0.989844 16.3322C2.90605 16.3322 4.67004 15.685 6.07867 14.581C4.27664 14.5429 2.76648 13.3627 2.24617 11.7383C2.5 11.7764 2.75379 11.8018 3.02031 11.8018C3.38832 11.8018 3.75637 11.751 4.09898 11.6622C2.22082 11.2814 0.812148 9.63172 0.812148 7.63934V7.58859C1.35781 7.89316 1.99238 8.08352 2.66492 8.10887C1.56086 7.37281 0.837539 6.11648 0.837539 4.69516C0.837539 3.93375 1.04055 3.23578 1.3959 2.62664C3.41367 5.11395 6.44668 6.73828 9.84766 6.91598C9.78422 6.61141 9.74613 6.29418 9.74613 5.97691C9.74613 3.71801 11.5736 1.87793 13.8451 1.87793C15.0253 1.87793 16.0913 2.37285 16.84 3.17234C17.7664 2.99469 18.6547 2.65203 19.4416 2.1825C19.137 3.1343 18.4898 3.93379 17.6395 4.44137C18.4644 4.35258 19.2639 4.1241 19.9999 3.80687C19.4416 4.61902 18.7436 5.34234 17.9441 5.92613Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
    >
      <path
        d="M15.1194 5.32003H16.9994V2.14003C16.0891 2.04538 15.1745 1.99865 14.2594 2.00003C11.5394 2.00003 9.67938 3.66003 9.67938 6.70003V9.32003H6.60938V12.88H9.67938V22H13.3594V12.88H16.4194L16.8794 9.32003H13.3594V7.05003C13.3594 6.00003 13.6394 5.32003 15.1194 5.32003Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();

    if (!footerRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      revealOnScroll("[data-footer-copy]", {
        trigger: footerRef.current,
        start: "top 88%",
        y: 34,
        stagger: 0.06,
        duration: 0.9,
        ease: premiumEaseSoft,
      });

      revealOnScroll("[data-footer-meta]", {
        trigger: footerRef.current,
        start: "top 92%",
        y: 26,
        stagger: 0.06,
        duration: 0.82,
        ease: premiumEaseSoft,
      });

      gsap.fromTo(
        "[data-footer-wordmark]",
        {
          yPercent: 28,
          autoAlpha: 0,
          clipPath: "inset(100% 0 0 0)",
        },
        {
          yPercent: 0,
          autoAlpha: 1,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.15,
          ease: premiumEase,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 82%",
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden bg-accent-red pb-[1.875rem] pt-20 text-white"
    >
      <Container>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between">
            <div
              data-footer-copy
              className="max-w-[15rem] text-[1.13rem] leading-[1.6] tracking-[-0.03em]"
            >
              {footerData.tagline}
            </div>

            <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[repeat(4,minmax(0,1fr))] xl:gap-12">
              {footerData.groups.map((group) => (
                <div
                  key={group.title}
                  data-footer-copy
                  className="flex flex-col gap-4"
                >
                  <h3 className="text-[1.13rem] leading-[1.6] tracking-[-0.03em]">
                    {group.title}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {group.links.map((link) => (
                      <Link
                        key={`${group.title}-${link.label}`}
                        href={link.href}
                        className="group block overflow-hidden text-white/70 transition-[color,transform] duration-500 [transition-timing-function:var(--ease-premium)] hover:translate-x-1 hover:text-white"
                      >
                        <span className="text-slide">
                          <span className="text-slide-track">
                            <span>{link.label}</span>
                            <span aria-hidden="true">{link.label}</span>
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div data-footer-copy className="flex flex-col gap-4">
                <h3 className="text-[1.13rem] leading-[1.6] tracking-[-0.03em]">
                  Contact
                </h3>
                <div className="space-y-1 text-white/70">
                  {footerData.addressLines.map((line) => (
                    <div
                      key={line}
                      className="transition-transform duration-500 [transition-timing-function:var(--ease-premium)] hover:translate-x-1"
                    >
                      {line}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-2">
                  {footerData.socials.map((social) => (
                    <Link
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-[background-color,color,transform,border-color] duration-500 [transition-timing-function:var(--ease-premium)] hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-accent-red"
                    >
                      <SocialIcon label={social.label} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div data-footer-copy className="flex justify-end">
            <Link
              href="#hero"
              aria-label="Back to top"
              className="group transition-transform duration-500 [transition-timing-function:var(--ease-premium)] hover:-translate-y-1"
            >
              <RoundArrow
                inverse
                className="rotate-[-90deg] transition-transform duration-500 [transition-timing-function:var(--ease-premium)] group-hover:-translate-y-0.5 group-hover:rotate-[-90deg]"
              />
            </Link>
          </div>

          <div className="overflow-hidden border-t border-white/20 pt-12">
            <div
              data-footer-wordmark
              className="flex items-end justify-center text-[clamp(4.5rem,1.5rem+15vw,13.5rem)] leading-none tracking-[-0.08em]"
            >
              <span className="font-light italic">pro</span>
              <span>forma</span>
            </div>
          </div>

          <div
            data-footer-meta
            className="flex flex-col gap-3 text-center text-white/80 md:flex-row md:items-center md:justify-between"
          >
            <div>Copyright (c) 2025 ProForma</div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span>Designed by</span>
              <Link
                href="https://www.digitalbutlers.team/?utm_source=template&utm_medium=site&utm_campaign=arhispace+db"
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 transition-opacity duration-300 hover:opacity-100 hover:underline"
              >
                Digital Butlers
              </Link>
              <span className="hidden md:inline">|</span>
              <span>Powered by</span>
              <Link
                href="https://webflow.com/"
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 transition-opacity duration-300 hover:opacity-100 hover:underline"
              >
                Webflow
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
