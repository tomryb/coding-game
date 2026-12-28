"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { MaliFlowEditor } from "@/components/mali-flow/mali-flow-editor";
import { maliButtonClasses } from "@/components/mali-ui/mali-button";
import { MaliShell } from "@/components/mali-ui/mali-shell";

export default function Home() {
  const { t } = useTranslation();
  return (
    <MaliShell>
      <section className="py-12">
        <header className="flex items-center justify-between">
          <Link className="flex items-center gap-3 font-black text-[#24324A]" href="/">
            <Image src="/favicon.svg" alt="" width={48} height={48} className="h-12 w-12" />
            Mali Userzy
          </Link>
          <span className="rounded-full border border-[#DCE5F2] bg-white px-4 py-2 text-sm font-bold text-[#66758D]">
            {t("home.prototype")}
          </span>
        </header>

        <div className="grid items-center gap-12 py-16 lg:grid-cols-[1fr_420px] lg:py-24">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-[#805AD5]/10 px-4 py-2 text-sm font-black text-[#6547A7]">
              {t("home.badge")}
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-[#24324A] sm:text-6xl">
              {t("home.title")}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#5C6A80]">
              {t("home.description")}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/learning" className={maliButtonClasses()}>
                {t("home.start")}
              </Link>
              <Link href="/learning" className={maliButtonClasses("secondary")}>
                {t("home.lesson")}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-[420px]">
            <div className="absolute inset-8 rounded-[40px] bg-[#3977F6] shadow-[0_24px_60px_rgba(57,119,246,0.24)]" />
            <div className="absolute bottom-12 left-8 right-8 rounded-[28px] border border-[#DCE5F2] bg-white p-5 shadow-xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#35B779] text-xl">
                  ↑
                </span>
                <span className="font-black text-[#24324A]">{t("blocks.forward")}</span>
              </div>
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#805AD5] text-xl">
                  ↻
                </span>
                <span className="font-black text-[#24324A]">{t("blocks.repeat")}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD34E] text-xl">
                  ★
                </span>
                <span className="font-black text-[#24324A]">{t("home.goal")}</span>
              </div>
            </div>
            <div
              role="img"
              className="absolute right-3 top-3 flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#FF806E] text-4xl shadow-lg"
              aria-label={t("home.hero")}
            >
              🤖
            </div>
          </div>
        </div>

        <div id="edytor">
          <MaliFlowEditor />
        </div>
      </section>
    </MaliShell>
  );
}
