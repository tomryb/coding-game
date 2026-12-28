"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export function MaliShell({
  children,
  active = "start",
}: {
  children: ReactNode;
  active?: "start" | "learning" | "profile" | "settings";
}) {
  const { t } = useTranslation();
  const navItems = [
    { href: "/", label: t("nav.start"), value: "start" as const },
    { href: "/learning", label: t("nav.learning"), value: "learning" as const },
    { href: "/profile", label: t("nav.profile"), value: "profile" as const },
    { href: "/settings", label: t("nav.settings"), value: "settings" as const },
  ];

  return (
    <main className="min-h-screen px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <nav aria-label={t("nav.main")} className="flex items-center justify-between">
          <Link href="/" className="font-black text-[#24324A]">
            Mali Userzy
          </Link>
          <div className="flex gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active === item.value ? "page" : undefined}
                className={`rounded-xl px-4 py-2 text-sm font-black ${
                  active === item.value
                    ? "bg-[#2F66D4] text-white"
                    : "border border-[#DCE5F2] bg-white text-[#24324A]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
        {children}
      </div>
    </main>
  );
}
