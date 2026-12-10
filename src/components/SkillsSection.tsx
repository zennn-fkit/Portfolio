"use client";

import { useState } from "react";
import { cvData, type SkillCategory } from "@/data/cv";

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
  const [selected, setSelected] = useState<"All" | SkillCategory>("All");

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
              Technical & Core Capabilities
            </h2>
          </div>

          {/* Standardized Category Filter Controls (matches Projects filter pattern) */}
          <div
            role="group"
            aria-label="Filter skills by category"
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
                  className="min-h-[44px] min-w-[44px] rounded-full border px-4 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: active
                      ? "var(--cta-solid-bg)"
                      : "var(--surface-card)",
                    color: active
                      ? "var(--cta-solid-text)"
                      : "var(--text-primary)",
                    borderColor: active
                      ? "var(--cta-solid-bg)"
                      : "var(--border-hairline)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`items-start gap-5 lg:grid-cols-3 2xl:gap-7 ${
            selected === "All" ? "grid" : "hidden print:grid"
          }`}
        >
          {groupedCategories.map((group) => {
            const items = cvData.skills.filter((s) => s.category === group);
            return (
              <section
                key={group}
                aria-label={group}
                className="surface-card print-item flex flex-col rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {group}
                  </h3>
                  <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                    {items.length} skills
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
                            {skill.level}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {skill.context}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        {selected !== "All" && (
          <div className="no-print surface-card rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {selected}
              </h3>
              <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                {filtered.length} skills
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
                        {skill.level}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {skill.context}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
