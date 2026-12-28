"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MaliCard } from "@/components/mali-ui/mali-card";
import { MaliShell } from "@/components/mali-ui/mali-shell";

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const [saved, setSaved] = useState(false);

  const changeLanguage = async (language: "pl" | "en") => {
    await i18n.changeLanguage(language);
    localStorage.setItem("mali-language", language);
    setSaved(true);
  };

  return (
    <MaliShell active="settings">
      <section className="py-12">
        <h1 className="text-4xl font-black text-[#24324A]">{t("settings.title")}</h1>
        <MaliCard className="mt-6 max-w-xl">
          <fieldset>
            <legend className="text-xl font-black text-[#24324A]">{t("settings.language")}</legend>
            <p className="mt-2 text-[#66758D]">{t("settings.languageDescription")}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void changeLanguage("pl")}
                aria-pressed={i18n.resolvedLanguage?.startsWith("pl")}
                className="rounded-xl border-2 border-[#DCE5F2] px-5 py-3 font-black text-[#24324A] aria-pressed:border-[#3977F6] aria-pressed:bg-[#3977F6] aria-pressed:text-white"
              >
                {t("settings.polish")}
              </button>
              <button
                type="button"
                onClick={() => void changeLanguage("en")}
                aria-pressed={i18n.resolvedLanguage?.startsWith("en")}
                className="rounded-xl border-2 border-[#DCE5F2] px-5 py-3 font-black text-[#24324A] aria-pressed:border-[#3977F6] aria-pressed:bg-[#3977F6] aria-pressed:text-white"
              >
                {t("settings.english")}
              </button>
            </div>
          </fieldset>
          {saved ? (
            <p
              className="mt-5 rounded-xl bg-[#35B779]/10 px-4 py-3 font-black text-[#267A55]"
              role="status"
            >
              {t("settings.saved")}
            </p>
          ) : null}
        </MaliCard>
      </section>
    </MaliShell>
  );
}
