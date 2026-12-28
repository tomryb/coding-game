import type { Edge } from "@xyflow/react";
import { describe, expect, it } from "vitest";
import type { MaliBlockNode } from "../mali-flow-node";
import type { MaliBlockData } from "../mali-flow-types";
import { runMaliProgram } from "./mali-program-interpreter";
import { validateMaliProgram } from "./mali-program-validator";

const node = (
  id: string,
  instruction: MaliBlockData["instruction"],
  label: string,
  repeatCount?: number,
): MaliBlockNode =>
  ({
    id,
    type: "maliBlock",
    position: { x: 0, y: 0 },
    data: {
      instruction,
      label,
      category: instruction === "start" ? "start" : "movement",
      repeatCount,
    },
  }) as MaliBlockNode;

describe("Mali program domain", () => {
  it("rejects a program without a Start block", () => {
    const result = validateMaliProgram([node("move", "move-forward", "Idź")], []);
    expect(result.valid).toBe(false);
  });

  it("detects an orphaned block", () => {
    const nodes = [
      node("start", "start", "Start"),
      node("move", "move-forward", "Idź"),
      node("extra", "turn-right", "Skręć"),
    ];
    const edges: Edge[] = [{ id: "edge", source: "start", target: "move" }];
    expect(validateMaliProgram(nodes, edges).valid).toBe(false);
  });

  it("completes three forward steps toward the goal", () => {
    const nodes = [
      node("start", "start", "Start"),
      node("move", "move-forward", "Idź"),
      node("repeat", "repeat", "Powtórz 3 razy", 3),
    ];
    const edges: Edge[] = [
      { id: "start-repeat", source: "start", target: "repeat" },
      { id: "repeat-move", source: "repeat", target: "move" },
    ];
    const result = runMaliProgram(nodes, edges);
    expect(result.valid).toBe(true);
    expect(result.succeeded).toBe(true);
  });
});
