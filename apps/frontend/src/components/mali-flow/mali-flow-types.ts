export type MaliBlockCategory = "start" | "movement" | "control" | "loop" | "appearance";

export type MaliBlockData = {
  label: string;
  category: MaliBlockCategory;
  instruction?: "start" | "move-forward" | "turn-right" | "repeat" | "goal";
  repeatCount?: number;
};
