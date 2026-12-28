"use client";

import { Handle, type Node, type NodeProps, Position } from "@xyflow/react";
import { useTranslation } from "react-i18next";
import type { MaliBlockData } from "./mali-flow-types";

const categoryStyles: Record<MaliBlockData["category"], string> = {
  start: "border-[#3977F6] bg-[#3977F6]",
  movement: "border-[#35B779] bg-[#35B779]",
  control: "border-[#805AD5] bg-[#805AD5]",
  loop: "border-[#E58A24] bg-[#E58A24]",
  appearance: "border-[#FF806E] bg-[#FF806E]",
};

export type MaliBlockNode = Node<MaliBlockData, "maliBlock">;

export function MaliFlowNode({ data, selected }: NodeProps<MaliBlockNode>) {
  const { t } = useTranslation();
  const label =
    data.instruction === "start"
      ? t("blocks.start")
      : data.instruction === "move-forward"
        ? t("blocks.forward")
        : data.instruction === "turn-right"
          ? t("blocks.right")
          : data.instruction === "repeat"
            ? t("blocks.repeat")
            : data.label;
  return (
    <div
      className={`min-w-36 rounded-2xl border-2 px-4 py-3 text-center text-sm font-black text-white shadow-md ${
        categoryStyles[data.category]
      } ${selected ? "ring-4 ring-[#FFD34E]/70" : ""}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        aria-label={`${t("editor.input")} ${label}`}
        className="!h-3 !w-3 !border-2 !border-white !bg-[#24324A]"
      />
      <span>{label}</span>
      <Handle
        type="source"
        position={Position.Bottom}
        aria-label={`${t("editor.output")} ${label}`}
        className="!h-3 !w-3 !border-2 !border-white !bg-[#24324A]"
      />
    </div>
  );
}
