"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { cvData, isPlaceholderUrl, type ProjectCategory } from "@/data/cv";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

const fanTransforms = [
  { baseRotate: -7, hoverRotate: -10, baseX: -324, hoverX: -340, baseY: 22 },
  { baseRotate: -3, hoverRotate: -5, baseX: -186, hoverX: -196, baseY: 10 },
  { baseRotate: 3, hoverRotate: 5, baseX: 186, hoverX: 196, baseY: 10 },
  { baseRotate: 7, hoverRotate: 10, baseX: 324, hoverX: 340, baseY: 22 },
];

const heroFloatCycles = [
  { dur: "4.6s", delay: "-0.4s", tiltDir: -1, ampScale: 1.05 },
  { dur: "5.8s", delay: "-2.9s", tiltDir: 1, ampScale: 0.9 },
  { dur: "5.2s", delay: "-1.7s", tiltDir: -1, ampScale: 0.95 },
  { dur: "6.0s", delay: "-4.1s", tiltDir: 1, ampScale: 1.1 },
];

export function HeroSection() {
  const { profile } = cvData;
  const [fanned, setFanned] = useState(false);
  const [spreadScale, setSpreadScale] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(sectionRef, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mq2xl = window.matchMedia("(min-width: 1536px)");
    const mq2k = window.matchMedia("(min-width: 1920px)");
    const update = () => {
      if (mq2k.matches) setSpreadScale(1.28);
      else if (mq2xl.matches) setSpreadScale(1.16);
      else if (mqLg.matches) setSpreadScale(1);
      else setSpreadScale(0.85);
    };
    update();
    mqLg.addEventListener("change", update);
    mq2xl.addEventListener("change", update);
    mq2k.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mq2xl.removeEventListener("change", update);
      mq2k.removeEventListener("change", update);
    };
  }, []);
  const githubPending = isPlaceholderUrl(profile.socials.github);
  const linkedinPending = isPlaceholderUrl(profile.socials.linkedin);
  const emailPending = isPlaceholderUrl(profile.socials.email);

  const handleCardSelect = (targetCategory: ProjectCategory) => {
    window.history.replaceState(
      null,
      "",
      `?category=${encodeURIComponent(targetCategory)}#projects`
    );
    window.dispatchEvent(
      new CustomEvent("select-project-category", { detail: targetCategory })
    );
  };

  return (
    <section
      ref={sectionRef}
      id="profile"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip px-4 pt-5 pb-12 sm:px-6 sm:pt-7 sm:pb-16 2xl:pt-10 2xl:pb-20 2k:pt-14 2k:pb-24"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center 2xl:max-w-5xl 2k:max-w-6xl">
        {/* Mobile Availability Pill */}
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] sm:hidden">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--accent-signal)]"
          />
          {profile.availability}
        </span>

        {/* Portrait-over-Fanned-Cards Stack */}
        <div
          data-in-view={isHeroInView ? "true" : "false"}
          className="hero-stack relative mb-4 flex h-[250px] w-full max-w-[340px] items-end justify-center md:h-[276px] md:max-w-[820px] 2xl:mb-6 2xl:h-[304px] 2xl:max-w-[1040px] 2k:h-[324px] 2k:max-w-[1140px]"
          onMouseEnter={() => setFanned(true)}
          onMouseLeave={() => setFanned(false)}
          onFocus={() => setFanned(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFanned(false);
            }
          }}
        >
          <div className="absolute inset-x-0 top-7 z-10 hidden justify-center md:flex">
            {profile.fannedCards.map((card, index) => {
              const t = fanTransforms[index] ?? fanTransforms[0];
              const cycle = heroFloatCycles[index] ?? heroFloatCycles[0];
              const cardDelay = index === 1 || index === 2 ? 0.1 : 0.18;
              const floatStyle = {
                "--base-dur": cycle.dur,
                "--base-delay": cycle.delay,
                "--amp-scale": cycle.ampScale,
                "--tilt-dir": cycle.tiltDir,
              } as CSSProperties;
              return (
                <motion.div
                  key={card.id}
                  initial={
                    prefersReducedMotion
                      ? {
                          x: Math.round(t.baseX * spreadScale),
                          y: t.baseY,
                          scale: 1,
                          opacity: 1,
                          rotate: t.baseRotate,
                        }
                      : { x: 0, y: 76, scale: 0.55, opacity: 0, rotate: 0 }
                  }
                  animate={{
                    x: Math.round((fanned ? t.hoverX : t.baseX) * spreadScale),
                    y: t.baseY,
                    scale: 1,
                    opacity: 1,
                    rotate: fanned ? t.hoverRotate : t.baseRotate,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : {
                          type: "spring",
                          stiffness: 190,
                          damping: 23,
                          delay: fanned ? 0 : cardDelay,
                          opacity: { duration: 0.25, delay: cardDelay },
                        }
                  }
                  className="absolute"
                >
                  <a
                    href="#projects"
                    onClick={() => handleCardSelect(card.targetCategory)}
                    aria-label={`${card.label}: ${card.metricLabel}. Filter Projects by ${card.targetCategory}`}
                    className="hero-card-link group block h-[156px] w-[140px] rounded-2xl text-left 2xl:h-[172px] 2xl:w-[156px] 2k:h-[182px] 2k:w-[166px]"
                  >
                    <div className="hero-card-float h-full w-full" style={floatStyle}>
                      <div className="hero-card-surface surface-card flex h-full w-full flex-col justify-between rounded-2xl p-3">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono-code text-xs font-medium tracking-tight text-[var(--text-secondary)]">
                            {card.tag}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-signal)]"
                          />
                        </div>
                        <div className="surface-subtle hero-logo-box rounded-lg">
                          <span
                            aria-hidden="true"
                            className="hero-logo-mask"
                            style={{
                              WebkitMaskImage: `url(${card.iconSrc})`,
                              maskImage: `url(${card.iconSrc})`,
                            }}
                          />
                          <span aria-hidden="true" className="hero-logo-bar" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                              {card.label}
                            </p>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] opacity-60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-signal)] group-hover:opacity-100 group-focus-visible:opacity-100"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                            {card.metricLabel}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </div>

          <div aria-hidden="true" className="hero-portrait-aura z-0" />
          <div aria-hidden="true" className="hero-portrait-ground z-0" />

          <motion.div
            initial={
              prefersReducedMotion ? { y: 0, scale: 1 } : { y: 10, scale: 0.98 }
            }
            animate={{ y: 0, scale: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 260, damping: 24 }
            }
            className="hero-portrait-shadow relative z-20 flex h-[250px] w-[225px] items-end justify-center sm:h-[276px] sm:w-[255px] 2xl:h-[304px] 2xl:w-[280px] 2k:h-[324px] 2k:w-[298px]"
          >
            {profile.photoUrl ? (
              <Image
                src={profile.photoUrl}
                alt={profile.photoAlt}
                width={255}
                height={276}
                priority
                fetchPriority="high"
                className="hero-portrait-cutout h-full w-full origin-bottom scale-[1.12] object-contain object-bottom"
              />
            ) : (
              <span className="font-mono-code text-xs font-medium text-[var(--text-primary)]">
                [YOUR PHOTO]
              </span>
            )}
          </motion.div>
        </div>

        {/* Academic Identifier */}
        <p className="font-mono-code mb-2 text-xs tracking-wide text-[var(--text-secondary)]">
          {profile.fullName} / NIM {profile.nim}
          {profile.course ? ` / ${profile.course}` : ""}
        </p>

        {/* Editorial Display H1 with Inline Frosted Keyword Pill (Glass Surface 1 of 2) */}
        <h1
          id="hero-heading"
          className="font-editorial max-w-4xl text-[2.5rem] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3.5rem] lg:text-[4.25rem] 2xl:max-w-5xl 2xl:text-[5rem] 2k:text-[5.5rem]"
        >
          {profile.headlineStart}{" "}
          <span
            className="mx-1 inline-block rounded-full border px-4 py-0.5 italic backdrop-blur-md"
            style={{
              backgroundColor: "var(--frosted-pill-bg)",
              borderColor: "var(--frosted-pill-border)",
              boxShadow: "var(--shadow-ambient)",
            }}
          >
            {profile.headlineHighlight}
          </span>{" "}
          {profile.headlineEnd}
        </h1>

        {/* Concise Bio */}
        <p className="mt-3.5 max-w-[60ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base 2xl:mt-4 2xl:text-[1.0625rem]">
          {profile.bio}
        </p>

        {/* Primary & Secondary CTAs (Above the fold on 1440x900) */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full px-6 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--cta-solid-bg)",
              color: "var(--cta-solid-text)",
              boxShadow: "var(--shadow-ambient)",
            }}
          >
            Inspect Projects
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            style={{ boxShadow: "var(--shadow-ambient)" }}
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Print / Save CV
          </button>
        </div>

        {/* Circular Social Links (Omit pending URLs to avoid hijacking navigation) */}
        {(!githubPending || !linkedinPending || !emailPending) && (
          <div className="mt-4 flex items-center justify-center gap-3">
            {!githubPending && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="surface-card interactive-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            )}

            {!linkedinPending && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="surface-card interactive-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}

            {!emailPending && (
              <a
                href={`mailto:${profile.socials.email}`}
                aria-label="Send email"
                className="surface-card interactive-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {/* Mobile & Small-Tablet Technical Preview Strip (F5: visible below md) */}
        <div className="hero-mobile-cards mt-6 grid w-full grid-cols-2 gap-2.5 md:hidden">
          {profile.fannedCards.map((card) => (
            <a
              key={card.id}
              href="#projects"
              onClick={() => handleCardSelect(card.targetCategory)}
              aria-label={`${card.label}: ${card.metricLabel}. Filter Projects by ${card.targetCategory}`}
              className="surface-card interactive-card flex flex-col justify-between rounded-2xl p-3 text-left"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs text-[var(--accent-signal)]">
                  {card.tag}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
              </div>
              <div className="surface-subtle hero-logo-box my-2 rounded-lg">
                <span
                  role="img"
                  aria-label={card.iconAlt}
                  className="hero-logo-mask hero-logo-mask-mobile"
                  style={{
                    WebkitMaskImage: `url(${card.iconSrc})`,
                    maskImage: `url(${card.iconSrc})`,
                  }}
                />
                <span aria-hidden="true" className="hero-logo-bar" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {card.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {card.metricLabel}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
