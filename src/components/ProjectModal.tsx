"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { isPlaceholderUrl, type ProjectItem } from "@/data/cv";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon } from "@/components/BrandIcons";
import { NetworkDiagram } from "@/components/NetworkDiagrams";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { locale } = useLanguage();
  const ui = uiDictionary[locale];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const backdropMouseDownRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project]);

  const repoPending = project ? isPlaceholderUrl(project.repoUrl) : true;
  const demoPending = project ? isPlaceholderUrl(project.demoUrl) : true;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onMouseDown={(e) => {
            backdropMouseDownRef.current = e.target === e.currentTarget;
          }}
          onClick={(e) => {
            if (backdropMouseDownRef.current && e.target === e.currentTarget) {
              onClose();
            }
            backdropMouseDownRef.current = false;
          }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 sm:p-6 2xl:max-w-3xl 2xl:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-code text-xs text-[var(--accent-signal)]">
                  {ui.projects.categoryLabels[project.category].toUpperCase()} / {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-editorial mt-1 text-3xl leading-tight text-[var(--text-primary)] sm:text-4xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onMouseDown={(e) => {
            backdropMouseDownRef.current = e.target === e.currentTarget;
          }}
          onClick={(e) => {
            if (backdropMouseDownRef.current && e.target === e.currentTarget) {
              onClose();
            }
            backdropMouseDownRef.current = false;
          }}
                aria-label={ui.projectModal.closeAria}
                className="surface-subtle inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {project.imageUrl ? (
              <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt ?? project.title}
                  width={1024}
                  height={576}
                  unoptimized={project.imageUrl.toLowerCase().endsWith(".gif")}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="mt-3 rounded-2xl bg-[var(--surface-subtle)] p-3.5">
                <NetworkDiagram kind={project.diagram} className="h-14 w-full" />
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.summary}
            </p>

            <div className="mt-4 space-y-2.5">
              <div className="surface-subtle rounded-2xl p-3.5">
                <p className="font-mono-code text-xs font-medium text-[var(--text-secondary)]">
                  {ui.projectModal.problemLabel}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.problem}
                </p>
              </div>

              <div className="surface-subtle rounded-2xl p-3.5">
                <p className="font-mono-code text-xs font-medium text-[var(--text-secondary)]">
                  {ui.projectModal.architectureLabel}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.architecture}
                </p>
              </div>

              <div className="surface-subtle rounded-2xl p-3.5">
                <p className="font-mono-code text-xs font-medium text-[var(--text-secondary)]">
                  {ui.projectModal.outcomeLabel}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
              {!repoPending ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold"
                  style={{
                    backgroundColor: "var(--cta-solid-bg)",
                    color: "var(--cta-solid-text)",
                  }}
                >
                  <GitHubIcon className="h-4 w-4" />
                  {ui.projectModal.viewRepo}
                </a>
              ) : (
                <span className="surface-subtle inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs text-[var(--text-secondary)]">
                  <GitHubIcon className="h-4 w-4" />
                  {ui.projectModal.repoPending}
                </span>
              )}

              {!demoPending && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-subtle inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-[var(--text-primary)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {ui.projectModal.liveDemo}
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
