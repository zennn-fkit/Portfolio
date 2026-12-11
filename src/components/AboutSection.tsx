"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getCvData } from "@/data/cv-locale";
import { useLanguage } from "@/components/LanguageProvider";

export function AboutSection() {
  const { locale } = useLanguage();
  const { about } = getCvData(locale);
  const prefersReducedMotion = useReducedMotion();

  const revealInitial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 14 };
  const revealAnimate = { opacity: 1, y: 0 };
  const revealViewport = { once: true, amount: 0.2 as const };
  const revealEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 md:flex md:min-h-[calc(100svh-5.5rem)] md:flex-col md:justify-center md:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-9 xl:max-w-6xl lg:grid-cols-12 lg:items-center 2xl:max-w-[1360px] 2xl:gap-16 2k:max-w-[1520px]">
        <motion.div
          className="lg:col-span-5"
          initial={revealInitial}
          whileInView={revealAnimate}
          viewport={revealViewport}
          transition={{ duration: 0.45, ease: revealEase }}
        >
          <h2
            id="about-heading"
            className="font-editorial text-[clamp(2.125rem,8vw,2.75rem)] leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl lg:text-[clamp(3rem,3.6vw,4.25rem)]"
          >
            {about.headingStart}{" "}
            <span className="underline decoration-[var(--accent-signal)] decoration-2 underline-offset-8">
              {about.headingHighlight}
            </span>
          </h2>

          <div className="mt-5 max-w-[56ch] space-y-4 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] sm:text-base 2xl:mt-6 2xl:text-[1.0625rem] 2k:text-lg">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="surface-card divide-y divide-[var(--border-hairline)] overflow-hidden rounded-2xl lg:col-span-7"
          initial={revealInitial}
          whileInView={revealAnimate}
          viewport={revealViewport}
          transition={{ duration: 0.5, delay: 0.08, ease: revealEase }}
        >
          {about.pillars.map((pillar) => (
            <article
              key={pillar.label}
              className="relative px-5 py-5 sm:px-[1.375rem] sm:py-[1.125rem] 2xl:px-8 2xl:py-7 2k:py-8"
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-signal)]"
                />
                <p className="font-mono-code text-xs font-medium tracking-wider text-[var(--accent-signal)]">
                  {pillar.label}
                </p>
              </div>
              <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)] 2xl:mt-1.5 2xl:text-[0.9375rem]">
                {pillar.description}
              </p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
