"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
} from "lucide-react";
import { type ProjectCategory } from "@/data/cv";
import { getCvData } from "@/data/cv-locale";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { NetworkDiagram } from "@/components/NetworkDiagrams";
import { ProjectModal } from "@/components/ProjectModal";

const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Networking",
  "AI & Automation",
  "Apps & Systems",
];

const isProjectCategory = (
  value: string | null
): value is ProjectCategory =>
  value === "Networking" ||
  value === "AI & Automation" ||
  value === "Apps & Systems";

export function ProjectsSection() {
  const { locale } = useLanguage();
  const cvData = getCvData(locale);
  const ui = uiDictionary[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = activeProjectId
    ? cvData.projects.find((p) => p.id === activeProjectId) ?? null
    : null;
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const getCategoryLabel = (cat: "All" | ProjectCategory) =>
    cat === "All" ? ui.projects.allLabel : ui.projects.categoryLabels[cat];

  const handleCloseModal = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    const frameId = isProjectCategory(paramCat)
      ? window.requestAnimationFrame(() => setCategory(paramCat))
      : 0;

    const onSelectCategory = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (isProjectCategory(detail)) {
        setCategory(detail);
        setQuery("");
      }
    };

    window.addEventListener("select-project-category", onSelectCategory);
    return () => {
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      window.removeEventListener("select-project-category", onSelectCategory);
    };
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = cvData.projects.filter((project) => {
    const matchesCategory =
      category === "All" || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      project.title,
      project.summary,
      project.category,
      ...project.stack,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const syncCategoryUrl = useCallback((nextCategory: "All" | ProjectCategory) => {
    const hash = window.location.hash || "";
    const nextUrl =
      nextCategory === "All"
        ? `${window.location.pathname}${hash}`
        : `${window.location.pathname}?category=${encodeURIComponent(nextCategory)}${hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, []);

  const selectCategory = (nextCategory: "All" | ProjectCategory) => {
    setCategory(nextCategory);
    syncCategoryUrl(nextCategory);
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    syncCategoryUrl("All");
  };

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    const frameId = window.requestAnimationFrame(updateScrollState);
    return () => window.cancelAnimationFrame(frameId);
  }, [category, normalizedQuery, filtered.length, updateScrollState]);

  useEffect(() => {
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("article");
    const step = firstCard ? firstCard.offsetWidth + 20 : 380;
    el.scrollBy({
      left: direction * step,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="px-4 py-12 sm:px-6 sm:py-16 md:flex md:min-h-[calc(100svh-5.5rem)] md:flex-col md:justify-center md:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto w-full max-w-5xl xl:max-w-6xl 2xl:max-w-[1360px] 2k:max-w-[1520px]">
        <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end lg:mb-10 2xl:mb-12">
          <h2
            id="projects-heading"
            className="font-editorial text-[clamp(2.125rem,8vw,2.75rem)] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl lg:text-[clamp(3rem,3.6vw,4.25rem)]"
          >
            {ui.projects.heading}
          </h2>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            {ui.projects.subtitle}
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="no-print mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <label htmlFor="project-search" className="sr-only">
              {ui.projects.searchLabel}
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.projects.searchPlaceholder}
              className="surface-card min-h-[44px] w-full rounded-full pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
            />
          </div>

          <div
            role="group"
            aria-label={ui.projects.filterAria}
            className="flex flex-wrap gap-1.5"
          >
            {projectCategories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(cat)}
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
                  {getCategoryLabel(cat)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="no-print mb-4 flex items-center justify-between gap-4">
          <p
            role="status"
            aria-live="polite"
            className="font-mono-code text-xs tabular-nums text-[var(--text-secondary)]"
          >
            {ui.projects.countLabel(filtered.length)}
            {category !== "All" ? ` · ${getCategoryLabel(category)}` : ""}
          </p>

          {filtered.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                disabled={!canScrollPrev}
                aria-label={ui.projects.scrollLeftAria}
                className="surface-card inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                disabled={!canScrollNext}
                aria-label={ui.projects.scrollRightAria}
                className="surface-card inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Project Horizontal Track or Explicit Empty State (R-27) */}
        {filtered.length === 0 ? (
          <div className="no-print surface-card flex flex-col items-center justify-center rounded-3xl px-6 py-14 text-center">
            <p className="font-editorial text-2xl text-[var(--text-primary)]">
              {ui.projects.emptyTitle}
            </p>
            <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              {ui.projects.emptyDescription(
                query.trim(),
                getCategoryLabel(category)
              )}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold"
              style={{
                backgroundColor: "var(--cta-solid-bg)",
                color: "var(--cta-solid-text)",
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {ui.projects.resetFilters}
            </button>
          </div>
        ) : (
          <motion.div
            ref={trackRef}
            onScroll={updateScrollState}
            tabIndex={0}
            aria-label={ui.projects.listAria}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                scrollTrack(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                scrollTrack(-1);
              }
            }}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-[var(--accent-signal)] focus-visible:outline-offset-2 2xl:gap-7 print:grid print:grid-cols-3 print:overflow-visible print:pb-0"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  layout={!reduced}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: reduced ? 0.12 : 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="surface-card interactive-card group relative flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-2xl p-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent-signal)] has-[:focus-visible]:outline-offset-2 sm:w-[360px] sm:max-w-none lg:w-[380px] 2xl:w-[400px] print:w-auto"
                >
                  <div>
                    {/* Technical Schematic Header */}
                    <div className="mb-4 flex flex-col justify-between rounded-xl bg-[var(--surface-subtle)] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-code text-xs font-medium tracking-wider text-[var(--accent-signal)]">
                          {getCategoryLabel(project.category).toUpperCase()}
                        </span>
                        <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                          {project.year}
                        </span>
                      </div>

                      <div className="my-2.5">
                        {project.imageUrl ? (
                          <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)]">
                            <Image
                              src={project.imageUrl}
                              alt={project.imageAlt ?? project.title}
                              width={1024}
                              height={576}
                              unoptimized={project.imageUrl.toLowerCase().endsWith(".gif")}
                              className={
                                project.imageUrl.toLowerCase().endsWith(".gif")
                                  ? "aspect-video w-full bg-[var(--bg-base)] object-contain"
                                  : "aspect-video w-full object-cover object-top"
                              }
                            />
                          </div>
                        ) : (
                          <NetworkDiagram
                            kind={project.diagram}
                            className="h-12 w-full"
                          />
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[var(--bg-base)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3>
                      <button
                        type="button"
                        onClick={() => setActiveProjectId(project.id)}
                        className="text-left text-base font-semibold leading-snug text-[var(--text-primary)] after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {project.title}
                        <span className="sr-only">
                          {ui.projects.inspectAriaSuffix}
                        </span>
                      </button>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <span
                      aria-hidden="true"
                      className="surface-subtle inline-flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)]"
                    >
                      <span>{ui.projects.inspectArchitecture}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {filtered.length < cvData.projects.length && (
          <div className="hidden gap-5 print:grid sm:grid-cols-2 lg:grid-cols-3">
            {cvData.projects.map((project) => (
              <article
                key={`print-${project.id}`}
                className="surface-card print-item flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <p className="font-mono-code text-xs font-medium tracking-wider text-[var(--accent-signal)]">
                    {getCategoryLabel(project.category).toUpperCase()} / {project.year}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold leading-snug text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--bg-base)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={handleCloseModal} />
    </section>
  );
}
