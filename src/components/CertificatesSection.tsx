"use client";

import { Award, ExternalLink } from "lucide-react";
import { cvData, isPlaceholderUrl } from "@/data/cv";

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="px-4 py-14 sm:px-6 sm:py-20 2xl:py-24 2k:py-28"
    >
      <div className="mx-auto max-w-5xl xl:max-w-6xl 2xl:max-w-[1320px] 2k:max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end 2xl:mb-10">
          <h2
            id="certificates-heading"
            className="font-editorial text-4xl tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl 2xl:text-[3.5rem]"
          >
            Credentials & Training
          </h2>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Completed technical coursework, routing labs, and infrastructure training.
          </p>
        </div>

        {/* Structured Credential Ledger */}
        <div className="surface-card divide-y divide-[var(--border-hairline)] rounded-2xl">
          {cvData.certificates.map((cert) => {
            const verifyPending = isPlaceholderUrl(cert.verifyUrl);
            return (
              <article
                key={cert.id}
                className="print-item flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6 2xl:p-7"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--accent-signal)]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {cert.year}
                    </span>
                    {cert.credentialId && (
                      <span className="rounded-md bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono-code text-xs text-[var(--text-secondary)]">
                        {cert.credentialId}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-base font-semibold leading-snug text-[var(--text-primary)] sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                    {cert.issuer}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {cert.focus}
                  </p>
                </div>

                <div className="shrink-0">
                  {!verifyPending ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-subtle inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center font-mono-code text-xs text-[var(--text-secondary)]">
                      Verification link pending
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
