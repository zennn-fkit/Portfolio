"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export function SkipLink() {
  const { locale } = useLanguage();
  const ui = uiDictionary[locale];

  return (
    <a href="#main-content" className="skip-link no-print">
      {ui.skipToMain}
    </a>
  );
}
