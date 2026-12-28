"use client";

import { useTranslation } from "react-i18next";
import type { MaliBlockDefinition } from "./domain/mali-block-definitions";
import { MaliBlockDefinitions } from "./domain/mali-block-definitions";
import type { MaliBlockCategory } from "./mali-flow-types";

type MaliFlowToolbarProps = {
  onAddBlock: (
    category: MaliBlockCategory,
    label: string,
    instruction: MaliBlockDefinition["instruction"],
    repeatCount?: number,
  ) => void;
};

export function MaliFlowToolbar({ onAddBlock }: MaliFlowToolbarProps) {
  const { t } = useTranslation();
  const labelByInstruction: Record<MaliBlockDefinition["instruction"], string> = {
    start: t("blocks.start"),
    "move-forward": t("blocks.forward"),
    "turn-right": t("blocks.right"),
    repeat: t("blocks.repeat"),
    goal: t("blocks.start"),
  };
  return (
    <aside
      aria-label={t("editor.palette")}
      className="flex gap-3 overflow-x-auto rounded-2xl border border-[#DCE5F2] bg-white p-3 lg:flex-col lg:overflow-visible"
    >
      {MaliBlockDefinitions.map((block) => (
        <button
          key={`${block.category}-${block.label}`}
          type="button"
          onClick={() =>
            onAddBlock(
              block.category,
              labelByInstruction[block.instruction],
              block.instruction,
              block.repeatCount,
            )
          }
          draggable
          onDragStart={(event) => {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData(
              "application/mali-block",
              JSON.stringify({
                category: block.category,
                label: labelByInstruction[block.instruction],
                instruction: block.instruction,
                repeatCount: block.repeatCount,
              }),
            );
          }}
          className="min-w-40 rounded-xl border-2 border-[#DCE5F2] bg-[#F3F7FF] px-4 py-3 font-black text-[#24324A] hover:border-[#3977F6] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#3977F6]"
        >
          + {labelByInstruction[block.instruction]}
        </button>
      ))}
    </aside>
  );
}
