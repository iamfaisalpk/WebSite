"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import BrandLogo from "@/components/ui/BrandLogo";
import { canAnimate, gsap, registerGsap } from "@/lib/animations";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

function CartIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-[1.05rem] w-[1.05rem]"
    >
      <path
        d="M2.60593 2H0V0H4.39407L4.84288 4H16V9.93845L3.76941 12.3694L2.60593 2ZM15.5 17C14.6716 17 14 16.3284 14 15.5C14 14.6716 14.6716 14 15.5 14C16.3284 14 17 14.6716 17 15.5C17 16.3284 16.3284 17 15.5 17ZM5.5 17C4.67157 17 4 16.3284 4 15.5C4 14.6716 4.67157 14 5.5 14C6.32843 14 7 14.6716 7 15.5C7 16.3284 6.32843 17 5.5 17Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Navbar() {
  const headerRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDarkShell = pathname === "/" || pathname === "/about-us" || pathname === "/about";
  const contactHref = pathname === "/blog" ? "/#contact" : "#contact";
  const activeHref =
    pathname === "/about-us" || pathname === "/about"
      ? "/about-us"
      : pathname === "/projects"
        ? "/projects"
        : pathname === "/blog"
          ? "/blog"
          : pathname === "/services"
            ? "/#services"
            : null;

  useEffect(() => {
    registerGsap();

    if (!headerRef.current || !canAnimate()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -32, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.1,
        },
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleAnchorClick = (href: string) => {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      if (!href.startsWith("#")) {
        setMobileOpen(false);
        return;
      }

      const target = document.querySelector<HTMLElement>(href);

      if (!target) {
        return;
      }

      event.preventDefault();
      setMobileOpen(false);

      const offset = 108;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: canAnimate() ? "smooth" : "auto",
      });
    };
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 backdrop-blur-[50px] transition-all duration-500",
        isDarkShell
          ? cn(
              "border-b border-white/20",
              scrolled
                ? "bg-[#230706]/78 shadow-[0_16px_44px_rgba(7,3,3,0.22)]"
                : "bg-[#180605]/50",
            )
          : cn(
              "border-b border-black/8",
              scrolled
                ? "bg-[#ececeb]/88 shadow-[0_16px_44px_rgba(13,11,11,0.08)]"
                : "bg-[#ececeb]/72",
            ),
      )}
    >
      <Container className="flex h-[6.1rem] items-center">
        <Link
          href="/"
          aria-label="Go to homepage hero"
          className={cn(
            "shrink-0 transition-opacity duration-300 hover:opacity-80",
            isDarkShell ? "text-white" : "text-ink",
          )}
        >
          <BrandLogo
            className={cn(
              "w-[8.25rem] md:w-[8.75rem]",
              isDarkShell ? "text-white" : "text-ink",
            )}
          />
        </Link>

        <nav className="mx-auto hidden lg:block" aria-label="Primary">
          <ul className="flex items-center gap-[3.25vw]">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={handleAnchorClick(item.href)}
                  className={cn(
                    "group inline-flex px-2 py-1 text-[1rem] leading-[1.6] tracking-[-0.03em] transition-[color,opacity] duration-500 [transition-timing-function:var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                    item.href === activeHref
                      ? isDarkShell
                        ? "text-white"
                        : "text-ink"
                      : isDarkShell
                        ? "text-white/82 hover:text-white"
                        : "text-ink/72 hover:text-ink",
                  )}
                  aria-current={item.href === activeHref ? "page" : undefined}
                >
                  <span className="text-slide">
                    <span className="text-slide-track">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3 md:gap-4">
          <button
            type="button"
            aria-label="Open cart"
            className={cn(
              "group relative hidden items-center pr-[1.875rem] transition-opacity duration-300 hover:opacity-80 sm:flex",
              isDarkShell ? "text-white/90" : "text-ink/88",
            )}
          >
            <CartIcon />
            <span className="absolute -bottom-2 left-[0.6rem] flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-white px-[0.28rem] text-[0.7rem] leading-none text-ink">
              0
            </span>
          </button>

          <Button
            href={contactHref}
            variant={isDarkShell ? "outlineLight" : "surface"}
            className="hidden min-w-[6.6rem] px-6 py-[0.85rem] text-[0.95rem] lg:inline-flex"
          >
            Contact
          </Button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((value) => !value)}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 lg:hidden",
              isDarkShell
                ? "border border-white/20 bg-white/5 text-white hover:bg-white/12 focus-visible:ring-white/60"
                : "border border-black/10 bg-white/55 text-ink hover:bg-white focus-visible:ring-black/20",
            )}
          >
            <div className="relative h-3.5 w-[1.1rem]">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-0 block h-px w-full bg-current"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-[6px] block h-px w-full bg-current"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-0 block h-px w-full bg-current"
              />
            </div>
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "backdrop-blur-2xl lg:hidden",
              isDarkShell
                ? "border-t border-white/10 bg-[#120404]/92"
                : "border-t border-black/8 bg-[#ececeb]/96",
            )}
          >
            <Container className="flex flex-col gap-6 py-6">
              <nav aria-label="Mobile primary">
                <ul className="flex flex-col gap-4">
                  {navLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={handleAnchorClick(item.href)}
                        className={cn(
                          "block text-[1.7rem] leading-none tracking-[-0.05em] transition-opacity duration-300",
                          item.href === activeHref
                            ? isDarkShell
                              ? "text-white"
                              : "text-ink"
                            : isDarkShell
                              ? "text-white/78"
                              : "text-ink/70",
                        )}
                        aria-current={item.href === activeHref ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-3">
                <Button
                  href={contactHref}
                  variant="light"
                  className="w-fit"
                >
                  Contact
                </Button>
                <button
                  type="button"
                  className={cn(
                    "relative inline-flex h-[3.3rem] w-[3.3rem] items-center justify-center rounded-full",
                    isDarkShell
                      ? "border border-white/20 text-white"
                      : "border border-black/10 text-ink",
                  )}
                  aria-label="Open cart"
                >
                  <CartIcon />
                  <span className="absolute bottom-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[0.65rem] leading-none text-ink">
                    0
                  </span>
                </button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
