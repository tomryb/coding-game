"use client";

import Link from "next/link";
import { use } from "react";
import { useTranslation } from "react-i18next";
import { maliButtonClasses } from "@/components/mali-ui/mali-button";
import { MaliCard } from "@/components/mali-ui/mali-card";
import { MaliShell } from "@/components/mali-ui/mali-shell";

export function LessonPageContent({ params }: { params: Promise<{ slug: string }> }) {
  const { t } = useTranslation();
  const { slug } = use(params);
  const title = slug === "sequence" ? t("lesson.sequence") : t("lesson.help");

  return (
    <MaliShell active="learning">
      <section className="grid gap-6 py-12 lg:grid-cols-[1fr_340px]">
        <MaliCard className="min-h-[420px]">
          <p className="text-sm font-black text-[#805AD5]">{t("lesson.label")}</p>
          <h1 className="mt-2 text-4xl font-black text-[#24324A]">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#66758D]">
            {t("lesson.description")}
          </p>
          <div className="mt-8 flex min-h-52 items-center justify-center rounded-[20px] bg-[#F3F7FF]">
            <span aria-label={t("editor.robot")} className="text-7xl" role="img">
              🤖
            </span>
            <span aria-label={t("editor.star")} className="ml-24 text-5xl" role="img">
              ⭐
            </span>
          </div>
        </MaliCard>
        <MaliCard>
          <h2 className="text-xl font-black text-[#24324A]">{t("lesson.whatNext")}</h2>
          <ul className="mt-5 space-y-3 text-[#66758D]">
            <li>1. {t("lesson.step1")}</li>
            <li>2. {t("lesson.step2")}</li>
            <li>3. {t("lesson.step3")}</li>
          </ul>
          <Link href="/#edytor" className={`mt-6 block text-center ${maliButtonClasses()}`}>
            {t("lesson.openEditor")}
          </Link>
        </MaliCard>
      </section>
    </MaliShell>
  );
}
