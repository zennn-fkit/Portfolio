"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { GraduationCap } from "lucide-react";
import { getCvData } from "@/data/cv-locale";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export function EducationSection() {
  const { locale } = useLanguage();
  const cvData = getCvData(locale);
  const ui = uiDictionary[locale];
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const syncNodes = useCallback((progress: number) => {
    const timeline = containerRef.current;
    if (!timeline) return;

    const rail = timeline.querySelector<HTMLElement>(".education-timeline-rail");
    if (!rail) return;
    const railRect = rail.getBoundingClientRect();
    if (railRect.height <= 0) return;

    const beamTipY = railRect.top + progress * 0.96 * railRect.height;
    const nodes = timeline.querySelectorAll<HTMLElement>("[data-timeline-node]");
    nodes.forEach((node, idx) => {
      const rect = node.getBoundingClientRect();
      const startY = idx === 0 ? railRect.top + 4 : rect.top;
      const span = Math.max(rect.height, 20);
      const raw = (beamTipY - startY) / span;
      const p = Math.min(1, Math.max(0, raw));
      const reached = beamTipY >= startY + 2;

      node.style.setProperty("--node-progress", p.toFixed(3));
      node.dataset.active = reached ? "true" : "false";

      const tick = node.nextElementSibling as HTMLElement | null;
      if (tick && tick.classList.contains("education-timeline-tick")) {
        tick.dataset.active = reached ? "true" : "false";
      }
    });
  }, []);

  useMotionValueEvent(scaleY, "change", (value) => {
    syncNodes(prefersReducedMotion ? 1 : value);
  });

  useEffect(() => {
    const timeline = containerRef.current;
    if (!timeline) return;

    const run = () => syncNodes(prefersReducedMotion ? 1 : scaleY.get());
    const raf = requestAnimationFrame(run);

    const ro = new ResizeObserver(run);
    ro.observe(timeline);

    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", run);
    };
  }, [prefersReducedMotion, scaleY, syncNodes]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 md:flex md:min-h-[calc(100svh-5.5rem)] md:flex-col md:justify-center md:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-[1360px] 2k:max-w-[1520px]">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end lg:mb-10 2xl:mb-12">
          <h2
            id="education-heading"
            className="font-editorial text-[clamp(2.125rem,8vw,2.75rem)] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl lg:text-[clamp(3rem,3.6vw,4.25rem)]"
          >
            {ui.education.heading}
          </h2>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            {ui.education.subtitle}
          </p>
        </div>

        <div ref={containerRef} className="education-timeline">
          <div className="education-timeline-rail" aria-hidden="true">
            <motion.div
              style={{ scaleY: prefersReducedMotion ? 1 : scaleY, originY: 0 }}
              className="education-timeline-beam no-print"
            />
          </div>

          <div className="education-timeline-list">
            {cvData.education.map((edu) => {
              const isOngoing = /present|sekarang/i.test(edu.period);
              return (
                <article
                  key={edu.id}
                  className="surface-card interactive-card print-item relative rounded-2xl p-6 sm:p-7 2xl:p-9 2k:p-10"
                >
                  <span
                    aria-hidden="true"
                    data-timeline-node="true"
                    data-active="false"
                    className={`education-timeline-node ${
                      isOngoing
                        ? "education-timeline-node-ongoing"
                        : "education-timeline-node-done"
                    }`}
                  >
                    <span className="education-timeline-node-halo no-print" />
                    <span className="education-timeline-node-clip">
                      <span
                        className={`no-print ${
                          isOngoing
                            ? "education-timeline-node-fill-soft"
                            : "education-timeline-node-fill-solid"
                        }`}
                      />
                    </span>
                    {isOngoing ? (
                      <>
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="education-timeline-icon-muted"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="3" />
                          <path d="M16.24 7.76a6 6 0 0 1 0 8.49" />
                          <path d="M7.76 16.24a6 6 0 0 1 0-8.49" />
                        </svg>
                        <span className="education-timeline-icon-active education-timeline-icon-signal no-print">
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="3" />
                            <path d="M16.24 7.76a6 6 0 0 1 0 8.49" />
                            <path d="M7.76 16.24a6 6 0 0 1 0-8.49" />
                          </svg>
                        </span>
                      </>
                    ) : (
                      <>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="education-timeline-icon-muted"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        <span className="education-timeline-icon-active education-timeline-icon-inv no-print">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </span>
                      </>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    data-active="false"
                    className="education-timeline-tick"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent-signal)]">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        <span className="font-mono-code">{edu.period}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                        {edu.institution} · {edu.location}
                      </p>
                    </div>

                    <span className="surface-subtle font-mono-code rounded-full px-3 py-1 text-xs text-[var(--text-primary)]">
                      {edu.gpaOrNote}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
