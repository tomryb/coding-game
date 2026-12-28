"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { MaliCard } from "@/components/mali-ui/mali-card";
import { MaliLoading } from "@/components/mali-ui/mali-loading";
import { MaliShell } from "@/components/mali-ui/mali-shell";
import { useGetLessonsQuery, useGetProgressQuery } from "@/store/api";

export default function LearningPage() {
  const { t } = useTranslation();
  const { data: lessons, isLoading } = useGetLessonsQuery();
  const { data: progress } = useGetProgressQuery("demo-child");
  const completedSlugs = new Set(
    progress?.filter((item) => item.completed).map((item) => item.lesson.slug) ?? [],
  );

  return (
    <MaliShell active="learning">
      <section className="py-12">
        <p className="text-sm font-black text-[#805AD5]">{t("learning.eyebrow")}</p>
        <h1 className="mt-2 text-4xl font-black text-[#24324A]">{t("learning.title")}</h1>
        {isLoading ? <MaliLoading label={t("learning.loading")} /> : null}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {lessons?.map((lesson) => (
            <MaliCard key={lesson.id}>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F7FF] text-xl font-black text-[#3977F6]">
                {lesson.order}
              </div>
              <h2 className="mt-5 text-xl font-black text-[#24324A]">
                {lesson.slug === "sequence"
                  ? t("learning.sequenceLesson")
                  : t("learning.firstSteps")}
              </h2>
              <p className="mt-2 text-sm text-[#66758D]">
                {completedSlugs.has(lesson.slug) ? t("learning.completed") : t("learning.current")}
              </p>
              <Link
                href={`/lesson/${lesson.slug}`}
                className="mt-5 inline-flex rounded-xl bg-[#3977F6] px-4 py-3 font-black text-white"
              >
                {t("learning.open")}
              </Link>
            </MaliCard>
          ))}
        </div>
      </section>
    </MaliShell>
  );
}
