import type { MaliBlockData } from "../mali-flow-types";

export type MaliBlockDefinition = {
  label: string;
  category: MaliBlockData["category"];
  instruction: NonNullable<MaliBlockData["instruction"]>;
  repeatCount?: number;
};

export const MaliBlockDefinitions: MaliBlockDefinition[] = [
  { label: "Start", category: "start", instruction: "start" },
  { label: "Idź do przodu", category: "movement", instruction: "move-forward" },
  { label: "Skręć w prawo", category: "movement", instruction: "turn-right" },
  { label: "Powtórz 3 razy", category: "loop", instruction: "repeat", repeatCount: 3 },
];
