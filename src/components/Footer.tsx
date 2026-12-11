"use client";

import { ArrowUp } from "lucide-react";
import { getCvData } from "@/data/cv-locale";
import { uiDictionary } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { locale } = useLanguage();
  const cvData = getCvData(locale);
  const ui = uiDictionary[locale];
  return (
    <footer className="no-print border-t border-[var(--border-hairline)] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-[var(--text-secondary)] sm:flex-row xl:max-w-6xl 2xl:max-w-[1320px] 2k:max-w-[1440px]">
        <p>
          {cvData.profile.fullName} · {cvData.profile.location}
        </p>
        <div className="flex items-center gap-5">
          <span className="font-mono-code">Next.js + Framer Motion</span>
          <a
            href="#profile"
            className="group inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-signal)]"
          >
            <span>{ui.footer.backToTop}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
