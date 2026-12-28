"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { maliButtonClasses } from "@/components/mali-ui/mali-button";
import { MaliCard } from "@/components/mali-ui/mali-card";
import { MaliShell } from "@/components/mali-ui/mali-shell";

export default function LessonCompletePage() {
  const { t } = useTranslation();
  return (
    <MaliShell active="learning">
      <section className="grid min-h-[560px] place-items-center py-12">
        <MaliCard className="max-w-xl text-center">
          <div className="text-7xl" role="img" aria-label={t("complete.star")}>
            ⭐
          </div>
          <h1 className="mt-5 text-4xl font-black text-[#24324A]">{t("complete.title")}</h1>
          <p className="mt-4 leading-7 text-[#66758D]">{t("complete.description")}</p>
          <Link href="/learning" className={`mt-6 inline-block ${maliButtonClasses()}`}>
            {t("complete.back")}
          </Link>
        </MaliCard>
      </section>
    </MaliShell>
  );
}
