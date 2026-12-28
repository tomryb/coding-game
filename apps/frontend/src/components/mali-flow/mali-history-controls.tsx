"use client";

import { useTranslation } from "react-i18next";

type MaliHistoryControlsProps = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

export function MaliHistoryControls({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: MaliHistoryControlsProps) {
  const { t } = useTranslation();
  return (
    <fieldset className="flex gap-2 border-0 p-0">
      <legend className="sr-only">{t("editor.history")}</legend>
      <button
        type="button"
        onClick={onUndo}
        disabled={!canUndo}
        className="rounded-xl border border-[#DCE5F2] bg-white px-3 py-2 text-sm font-black text-[#24324A] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t("editor.undo")}
      </button>
      <button
        type="button"
        onClick={onRedo}
        disabled={!canRedo}
        className="rounded-xl border border-[#DCE5F2] bg-white px-3 py-2 text-sm font-black text-[#24324A] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t("editor.redo")}
      </button>
    </fieldset>
  );
}
