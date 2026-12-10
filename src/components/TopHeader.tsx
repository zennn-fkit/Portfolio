"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { cvData } from "@/data/cv";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { id: "profile", label: "Profile" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const sectionParentMap: Record<string, string> = {
  profile: "profile",
  about: "profile",
  education: "profile",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  certificates: "projects",
  contact: "contact",
};

const observedSectionIds = Object.keys(sectionParentMap);

export function TopHeader() {
  const { theme, toggleTheme } = useTheme();
  const [clockText, setClockText] = useState("WIB --:-- (GMT+7)");
  const [activeId, setActiveId] = useState("profile");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const formatClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setClockText(`WIB ${formatted} (GMT+7)`);
      } catch {
        setClockText(cvData.profile.timezoneLabel);
      }
    };

    formatClock();
    const timer = window.setInterval(formatClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        const lastId = sections[sections.length - 1].id;
        setActiveId(sectionParentMap[lastId] ?? lastId);
        return;
      }

      const threshold = Math.min(180, window.innerHeight * 0.3);
      let current = sections[0].id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= threshold) {
          current = sec.id;
        }
      }
      setActiveId(sectionParentMap[current] ?? current);
    };

    const onScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    let rafId = 0;

    const updateNavVisibility = () => {
      rafId = 0;
      if (mobileOpen) {
        setNavVisible(true);
        return;
      }

      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 72) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 8) {
        setNavVisible(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateNavVisibility);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobileOpen]);

  const isNavShown = navVisible || mobileOpen;

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      firstFocusable?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])"
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !focusables.includes(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="no-print relative z-30 w-full">
        {/* Editorial Top Meta Strip */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-6 2xl:max-w-[1320px] 2k:max-w-[1440px]">
          <div className="font-mono-code text-xs tracking-tight text-[var(--text-secondary)] tabular-nums">
            {clockText}
          </div>

          <a
            href="#profile"
            className="font-editorial inline-flex min-h-[44px] items-center text-2xl italic tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-75"
          >
            {cvData.profile.wordmark}
          </a>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] sm:inline-flex">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-signal)]"
              />
              {cvData.profile.availability}
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden md:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden md:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Sticky Floating Navigation Pill (Direct sibling of <main> so sticky holds on scroll) */}
      <div
        className={`no-print sticky top-3 z-40 mx-auto w-full max-w-4xl px-4 sm:px-6 2xl:max-w-[960px] 2k:max-w-[1040px] ${
          isNavShown ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {mobileOpen && (
          <div
            aria-hidden="true"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="fixed inset-0 z-30 bg-black/35 md:hidden"
          />
        )}

        <nav
          aria-label="Primary sections"
          className={`relative z-40 flex items-center justify-between rounded-full border px-2 py-1 backdrop-blur-md transition-[transform,opacity,background-color,border-color] duration-300 ease-out motion-reduce:transition-none focus-within:pointer-events-auto focus-within:translate-y-0 focus-within:opacity-100 ${
            isNavShown
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-[calc(100%+1.25rem)] opacity-0"
          }`}
          style={{
            backgroundColor: "var(--nav-glass-bg)",
            borderColor: "var(--nav-glass-border)",
            boxShadow: "var(--shadow-ambient)",
          }}
        >
          <div className="hidden w-full items-center justify-between gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveId(item.id)}
                  className="relative inline-flex min-h-[44px] items-center justify-center rounded-full px-2.5 text-xs font-medium transition-colors lg:px-3.5"
                  style={{
                    color: isActive
                      ? "var(--text-primary)"
                      : "var(--text-secondary)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="surface-card absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Compact Nav Bar */}
          <div className="flex w-full items-center justify-between md:hidden">
            <span className="pl-3 text-xs font-medium text-[var(--text-secondary)]">
              Section:{" "}
              <strong className="font-semibold text-[var(--text-primary)]">
                {navItems.find((n) => n.id === activeId)?.label ?? "Profile"}
              </strong>
            </span>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 text-xs font-medium text-[var(--text-primary)]"
            >
              {mobileOpen ? (
                <>
                  <X className="h-4 w-4" aria-hidden="true" />
                  Close
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  Menu
                </>
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Section navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="surface-card relative z-40 mt-2 rounded-2xl p-3 md:hidden"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
                <span className="font-mono-code pl-1 text-xs font-medium text-[var(--text-secondary)]">
                  Navigate
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Close
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-3 text-sm font-medium text-[var(--text-primary)] transition-colors ${
                      isActive
                        ? "surface-subtle font-semibold"
                        : "hover:bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[var(--accent-signal)]"
                      />
                    )}
                  </a>
                );
              })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
