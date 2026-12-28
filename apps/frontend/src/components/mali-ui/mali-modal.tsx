"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

type MaliModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function MaliModal({ open, title, onClose, children }: MaliModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[20px] border border-[#DCE5F2] bg-white p-6 text-[#24324A] shadow-xl"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-black">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 min-w-11 rounded-xl border border-[#DCE5F2] font-black"
          aria-label={t("common.close")}
        >
          ×
        </button>
      </div>
      <div className="mt-5">{children}</div>
    </dialog>
  );
}
