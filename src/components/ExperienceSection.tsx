"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { type ExperienceItem } from "@/data/cv";
import { getCvData } from "@/data/cv-locale";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

function extractYear(period: string): string {
  const match = period.match(/\b(20\d{2})\b/);
  return match ? match[1] : "";
}

interface ExperienceCardProps {
  item: ExperienceItem;
  typeLabel: string;
  isOpen: boolean;
  onToggle: (id: string) => void;
  reduced: boolean;
}

function ExperienceParallaxCard({
  item,
  typeLabel,
  isOpen,
  onToggle,
  reduced,
}: ExperienceCardProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 28 });
  const yearY = useTransform(smooth, [0, 1], [16, -18]);
  const year = extractYear(item.period);
  const panelId = `exp-panel-${item.id}`;

  return (
    <div ref={rowRef} className="relative">
      {year && (
        <motion.span
          aria-hidden="true"
          style={reduced ? undefined : { y: yearY }}
          className="font-editorial pointer-events-none absolute -top-3 right-4 z-0 hidden select-none text-6xl leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)] opacity-[0.065] sm:block lg:right-6 lg:text-7xl"
        >
          {year}
        </motion.span>
      )}

      <article
        className={`surface-card interactive-card print-item relative z-10 overflow-hidden rounded-2xl transition-colors ${
          isOpen ? "border-[var(--border-strong)]" : ""
        }`}
      >
        <h3>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => onToggle(item.id)}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left sm:px-7 sm:py-4 2xl:px-8 2xl:py-5"
          >
            <span className="block min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="surface-subtle font-mono-code rounded-md px-2 py-0.5 text-xs text-[var(--text-secondary)]">
                  {typeLabel}
                </span>
                <span className="font-mono-code text-xs text-[var(--accent-signal)]">
                  {item.period}
                </span>
              </span>
              <span className="mt-1 block text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                {item.role}
              </span>
              <span className="block text-sm text-[var(--text-secondary)]">
                {item.organization} · {item.location}
              </span>
            </span>

            <span
              aria-hidden="true"
              className="no-print surface-subtle inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)]"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
        </h3>

        <motion.div
          id={panelId}
          aria-hidden={!isOpen}
          initial={false}
          animate={{
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="print-expand overflow-hidden"
        >
          <div className="border-t border-[var(--border-hairline)] px-5 pb-5 pt-3.5 sm:px-7">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.summary}
            </p>
            <ul className="mt-3 space-y-1.5">
              {item.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-signal)]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </article>
    </div>
  );
}

export function ExperienceSection() {
  const { locale } = useLanguage();
  const cvData = getCvData(locale);
  const ui = uiDictionary[locale];
  const prefersReducedMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement>(null);
  const lastScrollIndexRef = useRef(-1);

  const [openIds, setOpenIds] = useState<Set<string>>(() =>
    cvData.experience[0] ? new Set([cvData.experience[0].id]) : new Set()
  );
  const [manualAll, setManualAll] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (prefersReducedMotion || manualAll) return;

    const total = cvData.experience.length;
    if (total === 0) return;

    const entryThreshold = 0.2;
    let nextIndex = 0;
    if (progress >= entryThreshold) {
      const normalized = Math.min(
        0.9999,
        (progress - entryThreshold) / (1 - entryThreshold)
      );
      nextIndex = Math.floor(normalized * total);
    }

    if (nextIndex !== lastScrollIndexRef.current) {
      lastScrollIndexRef.current = nextIndex;
      const targetItem = cvData.experience[nextIndex];
      if (targetItem) {
        setOpenIds(new Set([targetItem.id]));
      }
    }
  });

  const allExpanded =
    cvData.experience.length > 0 && openIds.size === cvData.experience.length;

  const toggleItem = (id: string) => {
    setManualAll(false);
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setManualAll(false);
      lastScrollIndexRef.current = -1;
      setOpenIds(new Set());
    } else {
      setManualAll(true);
      setOpenIds(new Set(cvData.experience.map((item) => item.id)));
    }
  };

  const useStickyTrack = !prefersReducedMotion && !manualAll;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 md:flex md:min-h-[calc(100svh-5.5rem)] md:flex-col md:justify-center md:py-20 2xl:py-24 2k:py-28"
    >
      <div
        ref={trackRef}
        className={`mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-[1360px] 2k:max-w-[1520px] ${
          useStickyTrack ? "min-h-[min(230vh,1900px)]" : ""
        }`}
      >
        <div className={useStickyTrack ? "sticky top-20 sm:top-24" : ""}>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-8 2xl:mb-10">
            <div>
              <h2
                id="experience-heading"
                className="font-editorial text-[clamp(2.125rem,8vw,2.75rem)] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl lg:text-[clamp(3rem,3.6vw,4.25rem)]"
              >
                {ui.experience.heading}
              </h2>
              <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                {ui.experience.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={toggleAll}
              className="no-print surface-card interactive-card inline-flex min-h-[44px] self-start rounded-full px-4 text-xs font-semibold text-[var(--text-primary)] sm:self-auto"
            >
              <span className="self-center">
                {allExpanded
                  ? ui.experience.collapseAll
                  : ui.experience.expandAll}
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-3.5">
            {cvData.experience.map((item) => (
              <ExperienceParallaxCard
                key={item.id}
                item={item}
                typeLabel={ui.experience.typeLabels[item.type]}
                isOpen={openIds.has(item.id)}
                onToggle={toggleItem}
                reduced={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
