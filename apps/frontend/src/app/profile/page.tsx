"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { MaliButton } from "@/components/mali-ui/mali-button";
import { MaliCard } from "@/components/mali-ui/mali-card";
import { MaliInput } from "@/components/mali-ui/mali-input";
import { MaliLoading } from "@/components/mali-ui/mali-loading";
import { MaliModal } from "@/components/mali-ui/mali-modal";
import { MaliShell } from "@/components/mali-ui/mali-shell";
import { useCreateProfileMutation, useGetProfilesQuery, useGetProgressQuery } from "@/store/api";

export default function ProfilePage() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { data: profiles, isLoading } = useGetProfilesQuery();
  const { data: progress } = useGetProgressQuery("demo-child");
  const [createProfile, { isLoading: isCreating }] = useCreateProfileMutation();
  const profileSchema = z.object({
    name: z.string().trim().min(1, t("profile.nameRequired")).max(30, t("profile.nameMax")),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{ name: string; color: string }>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", color: "#3977F6" },
  });

  const submitProfile = handleSubmit(async (values) => {
    await createProfile(values).unwrap();
    reset();
    setOpen(false);
  });

  return (
    <MaliShell>
      <section className="py-12">
        <h1 className="text-4xl font-black text-[#24324A]">{t("profile.title")}</h1>
        <MaliButton className="mt-5" onClick={() => setOpen(true)}>
          {t("profile.add")}
        </MaliButton>
        {isLoading ? <MaliLoading label={t("profile.loading")} /> : null}
        {profiles?.map((profile) => (
          <MaliCard key={profile.id} className="mt-6 max-w-xl">
            <div className="flex items-center gap-4">
              <span
                className="flex h-16 w-16 items-center justify-center rounded-full text-2xl"
                style={{ backgroundColor: profile.color }}
                role="img"
                aria-label={t("profile.avatar")}
              >
                MU
              </span>
              <div>
                <h2 className="text-xl font-black text-[#24324A]">{profile.name}</h2>
                <p className="mt-1 text-[#66758D]">
                  {t("profile.completedLessons")}:{" "}
                  {progress?.filter((item) => item.completed).length ?? 0}
                </p>
              </div>
            </div>
          </MaliCard>
        ))}
        <MaliModal open={open} title={t("profile.add")} onClose={() => setOpen(false)}>
          <form onSubmit={(event) => void submitProfile(event)} className="grid gap-5">
            <MaliInput
              id="profile-name"
              label={t("profile.name")}
              autoComplete="off"
              error={errors.name}
              {...register("name")}
            />
            <MaliInput
              id="profile-color"
              label={t("profile.color")}
              type="color"
              error={errors.color}
              {...register("color")}
            />
            <MaliButton type="submit" disabled={isCreating}>
              {isCreating ? t("common.loading") : t("profile.save")}
            </MaliButton>
          </form>
        </MaliModal>
      </section>
    </MaliShell>
  );
}
