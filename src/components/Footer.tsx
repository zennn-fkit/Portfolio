import { cvData } from "@/data/cv";

export function Footer() {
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
            className="inline-flex min-h-[44px] items-center font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
