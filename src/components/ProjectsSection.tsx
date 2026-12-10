"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import { cvData, type ProjectCategory, type ProjectItem } from "@/data/cv";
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
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleCloseModal = useCallback(() => {
    setActiveProject(null);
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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="px-4 py-14 sm:px-6 sm:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto max-w-5xl xl:max-w-6xl 2xl:max-w-[1320px] 2k:max-w-[1440px]">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end 2xl:mb-10">
          <h2
            id="projects-heading"
            className="font-editorial text-4xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl 2xl:text-[3.5rem]"
          >
            A Glimpse of My Craft
          </h2>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Selected IoT monitoring systems, home-lab infrastructure, and AI automation builds. Select any card for architecture notes.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="no-print mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <label htmlFor="project-search" className="sr-only">
              Search projects by title or technology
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
              placeholder="Search React, MikroTik, ESP32, MCP..."
              className="surface-card min-h-[44px] w-full rounded-full pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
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
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          Showing {filtered.length} of {cvData.projects.length} projects
        </p>

        {/* Project Grid or Explicit Empty State (R-27) */}
        {filtered.length === 0 ? (
          <div className="no-print surface-card flex flex-col items-center justify-center rounded-3xl px-6 py-14 text-center">
            <p className="font-editorial text-2xl text-[var(--text-primary)]">
              No matching projects found
            </p>
            <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              No entries match &ldquo;{query.trim()}&rdquo; in the {category}{" "}
              category.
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
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="surface-card interactive-card group relative flex flex-col justify-between rounded-2xl p-5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent-signal)] has-[:focus-visible]:outline-offset-2"
                >
                  <div>
                    {/* Technical Schematic Header */}
                    <div className="mb-4 flex flex-col justify-between rounded-xl bg-[var(--surface-subtle)] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-code text-xs font-medium tracking-wider text-[var(--accent-signal)]">
                          {project.category.toUpperCase()}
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
                        onClick={() => setActiveProject(project)}
                        className="text-left text-base font-semibold leading-snug text-[var(--text-primary)] after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {project.title}
                        <span className="sr-only">
                          {" "}
                          - Inspect architecture details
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
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
                    {project.category.toUpperCase()} / {project.year}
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
