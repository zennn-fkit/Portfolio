"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cvData } from "@/data/cv";

export function AboutSection() {
  const { about } = cvData;
  const prefersReducedMotion = useReducedMotion();
  const [activePillarIndex, setActivePillarIndex] = useState(0);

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
      className="px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto grid max-w-5xl gap-9 lg:grid-cols-12 lg:items-center">
        <motion.div
          className="lg:col-span-5"
          initial={revealInitial}
          whileInView={revealAnimate}
          viewport={revealViewport}
          transition={{ duration: 0.45, ease: revealEase }}
        >
          <h2
            id="about-heading"
            className="font-editorial text-4xl leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl"
          >
            {about.headingStart}{" "}
            <span className="underline decoration-[var(--accent-signal)] decoration-2 underline-offset-8">
              {about.headingHighlight}
            </span>
          </h2>

          <div className="mt-5 max-w-[56ch] space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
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
          {about.pillars.map((pillar, idx) => {
            const isActive = idx === activePillarIndex;
            return (
              <article
                key={pillar.label}
                onMouseEnter={() => setActivePillarIndex(idx)}
                className={`relative px-[1.375rem] py-[1.125rem] transition-colors ${
                  isActive ? "bg-[var(--surface-subtle)]/70" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive
                        ? "bg-[var(--accent-signal)]"
                        : "bg-[var(--border-strong)]"
                    }`}
                  />
                  <p className="font-mono-code text-xs font-medium tracking-wider text-[var(--accent-signal)]">
                    {pillar.label}
                  </p>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
