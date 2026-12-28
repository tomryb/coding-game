import { useTranslation } from "react-i18next";

export function MaliLoading({ label }: { label?: string }) {
  const { t } = useTranslation();
  return (
    <div
      className="grid min-h-24 place-items-center rounded-2xl border border-[#DCE5F2] bg-white"
      role="status"
      aria-live="polite"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-4 border-[#DCE5F2] border-t-[#3977F6]" />
      <span className="sr-only">{label ?? t("common.loading")}</span>
    </div>
  );
}
