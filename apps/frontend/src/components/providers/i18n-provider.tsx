"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n/config";

export function I18nProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage?.startsWith("en") ? "en" : "pl";
    const updateDocumentLanguage = (language: string) => {
      document.documentElement.lang = language.startsWith("en") ? "en" : "pl";
    };
    i18n.on("languageChanged", updateDocumentLanguage);
    return () => i18n.off("languageChanged", updateDocumentLanguage);
  }, []);
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
