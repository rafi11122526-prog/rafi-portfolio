"use client";

import { useEffect, useState } from "react";
import { profileConfig } from "@/data/profile";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/Icons";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profileConfig.navLinks.map((item) =>
      item.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#080B14]/88 backdrop-blur-md"
          : "border-b border-transparent bg-[#080B14]/65 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-lg py-1 pr-2 text-left"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/35 bg-[#101827] font-mono text-xs font-semibold tracking-wider text-cyan-300 transition-colors group-hover:border-cyan-400/60"
          >
            {profileConfig.initials}
          </span>
          <span className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">
              {profileConfig.brandName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[#94A3B8] sm:block">
              Full-Stack Web &amp; AI Developer
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {profileConfig.navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#101827] text-cyan-300"
                    : "text-[#94A3B8] hover:bg-[#101827]/60 hover:text-[#F8FAFC]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500 sm:inline-flex"
          >
            <span>Hire Me</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#101827] text-[#F8FAFC] transition-colors hover:border-blue-500/40 lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-slate-800/80 bg-[#080B14]/98 px-4 py-4 backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {profileConfig.navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#101827] text-cyan-300"
                      : "text-[#94A3B8] hover:bg-[#101827] hover:text-[#F8FAFC]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <span>Hire Me</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
