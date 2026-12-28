import type { Edge, Node } from "@xyflow/react";
import type { MaliBlockData } from "../mali-flow-types";
import { validateMaliProgram } from "./mali-program-validator";

export type MaliProgramFrame = {
  x: number;
  y: number;
  direction: "east" | "south" | "west" | "north";
  label: string;
};

export type MaliProgramResult = {
  valid: boolean;
  message: string;
  succeeded: boolean;
  frames: MaliProgramFrame[];
};

const goal = { x: 3, y: 0 };

export function runMaliProgram(nodes: Node<MaliBlockData>[], edges: Edge[]): MaliProgramResult {
  const validation = validateMaliProgram(nodes, edges);
  if (!validation.valid) {
    return {
      valid: false,
      succeeded: false,
      message: validation.message,
      frames: [],
    };
  }

  let currentId: string | undefined = validation.startId;
  let x = 0;
  let y = 0;
  let direction: MaliProgramFrame["direction"] = "east";
  const frames: MaliProgramFrame[] = [{ x, y, direction, label: "Start" }];

  while (currentId) {
    const node = nodes.find((item) => item.id === currentId);
    if (!node) break;

    const instruction = node.data.instruction;
    if (instruction === "move-forward") {
      if (direction === "east") x += 1;
      if (direction === "west") x -= 1;
      if (direction === "north") y -= 1;
      if (direction === "south") y += 1;
      frames.push({ x, y, direction, label: node.data.label });
    }

    if (instruction === "turn-right") {
      direction =
        direction === "east"
          ? "south"
          : direction === "south"
            ? "west"
            : direction === "west"
              ? "north"
              : "east";
      frames.push({ x, y, direction, label: node.data.label });
    }

    if (instruction === "repeat" && node.data.repeatCount) {
      const nextEdge = edges.find((edge) => edge.source === currentId);
      const repeatedNode = nodes.find((item) => item.id === nextEdge?.target);
      if (repeatedNode?.data.instruction === "move-forward") {
        for (let index = 0; index < node.data.repeatCount; index += 1) {
          if (direction === "east") x += 1;
          if (direction === "west") x -= 1;
          if (direction === "north") y -= 1;
          if (direction === "south") y += 1;
          frames.push({ x, y, direction, label: node.data.label });
        }
        currentId = edges.find((edge) => edge.source === repeatedNode.id)?.target;
        continue;
      }
    }

    currentId = edges.find((edge) => edge.source === currentId)?.target;
  }

  const succeeded = x === goal.x && y === goal.y;
  return {
    valid: true,
    succeeded,
    message: succeeded
      ? "Brawo! Robot dotarł do gwiazdki."
      : "Robot jeszcze nie dotarł do gwiazdki. Sprawdź kolejność i liczbę kroków.",
    frames,
  };
}
