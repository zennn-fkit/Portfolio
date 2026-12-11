"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type SkillCategory } from "@/data/cv";
import { getCvData } from "@/data/cv-locale";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

const categories: Array<"All" | SkillCategory> = [
  "All",
  "Networking & Telecom",
  "DevOps, AI & Tools",
  "Non-Technical",
];

const groupedCategories: SkillCategory[] = [
  "Networking & Telecom",
  "DevOps, AI & Tools",
  "Non-Technical",
];

export function SkillsSection() {
  const { locale } = useLanguage();
  const cvData = getCvData(locale);
  const ui = uiDictionary[locale];
  const [selected, setSelected] = useState<"All" | SkillCategory>("All");
  const reduced = useReducedMotion();

  const getCategoryLabel = (cat: "All" | SkillCategory) =>
    cat === "All" ? ui.skills.allLabel : ui.skills.categoryLabels[cat];

  const filtered =
    selected === "All"
      ? cvData.skills
      : cvData.skills.filter((skill) => skill.category === selected);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="px-4 py-14 sm:px-6 sm:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto max-w-5xl xl:max-w-6xl 2xl:max-w-[1320px] 2k:max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end 2xl:mb-10">
          <div>
            <h2
              id="skills-heading"
              className="font-editorial text-4xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl 2xl:text-[3.5rem]"
            >
              {ui.skills.heading}
            </h2>
          </div>

          {/* Standardized Category Filter Controls (matches Projects filter pattern) */}
          <div
            role="group"
            aria-label={ui.skills.filterAria}
            className="no-print flex flex-wrap gap-1.5"
          >
            {categories.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(cat)}
                  className="relative min-h-[44px] min-w-[44px] rounded-full border px-4 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor:
                      active && reduced
                        ? "var(--cta-solid-bg)"
                        : active
                          ? "transparent"
                          : "var(--surface-card)",
                    color: active
                      ? "var(--cta-solid-text)"
                      : "var(--text-primary)",
                    borderColor: active
                      ? "var(--cta-solid-bg)"
                      : "var(--border-hairline)",
                  }}
                >
                  {active && !reduced && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: "var(--cta-solid-bg)" }}
                    />
                  )}
                  <span className="relative z-10">{getCategoryLabel(cat)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selected === "All" ? (
            <motion.div
              key="skills-all"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{
                duration: reduced ? 0.12 : 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid items-start gap-5 lg:grid-cols-3 2xl:gap-7"
            >
              {groupedCategories.map((group, idx) => {
                const items = cvData.skills.filter((s) => s.category === group);
                return (
                  <motion.section
                    key={group}
                    aria-label={getCategoryLabel(group)}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: reduced ? 0.12 : 0.24,
                      delay: reduced ? 0 : idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="surface-card print-item flex flex-col rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        {getCategoryLabel(group)}
                      </h3>
                      <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                        {ui.skills.skillsCount(items.length)}
                      </span>
                    </div>

                    <ul className="divide-y divide-[var(--border-hairline)]">
                      {items.map((skill) => {
                        const isCore = skill.level === "Core";
                        return (
                          <li key={skill.id} className="py-3.5 last:pb-0">
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-[var(--text-primary)]">
                                {skill.name}
                              </span>
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  isCore
                                    ? ""
                                    : "border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                                }`}
                                style={
                                  isCore
                                    ? {
                                        backgroundColor: "var(--accent-signal-soft)",
                                        color: "var(--accent-signal-chip-text)",
                                      }
                                    : undefined
                                }
                              >
                                {ui.skills.levelLabels[skill.level]}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {skill.context}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.section>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={selected}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{
                duration: reduced ? 0.12 : 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="no-print surface-card rounded-2xl p-5 sm:p-6 2xl:p-8"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {getCategoryLabel(selected)}
                </h3>
                <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                  {ui.skills.skillsCount(filtered.length)}
                </span>
              </div>
              <ul className="grid gap-x-8 sm:grid-cols-2 2xl:grid-cols-3">
                {filtered.map((skill) => {
                  const isCore = skill.level === "Core";
                  return (
                    <li
                      key={skill.id}
                      className="border-b border-[var(--border-hairline)] py-4 last:border-b-0"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isCore
                              ? ""
                              : "border border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                          }`}
                          style={
                            isCore
                              ? {
                                  backgroundColor: "var(--accent-signal-soft)",
                                  color: "var(--accent-signal-chip-text)",
                                }
                              : undefined
                          }
                        >
                          {ui.skills.levelLabels[skill.level]}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {skill.context}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {selected !== "All" && (
          <div className="hidden items-start gap-5 print:grid lg:grid-cols-3">
            {groupedCategories.map((group) => {
              const items = cvData.skills.filter((s) => s.category === group);
              return (
                <section
                  key={`print-${group}`}
                  aria-label={getCategoryLabel(group)}
                  className="surface-card print-item flex flex-col rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {getCategoryLabel(group)}
                    </h3>
                    <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                      {ui.skills.skillsCount(items.length)}
                    </span>
                  </div>
                  <ul className="divide-y divide-[var(--border-hairline)]">
                    {items.map((skill) => (
                      <li key={`print-${skill.id}`} className="py-2.5 last:pb-0">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
