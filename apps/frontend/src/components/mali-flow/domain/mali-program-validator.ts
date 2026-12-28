import type { Edge, Node } from "@xyflow/react";
import type { MaliBlockData } from "../mali-flow-types";

export type MaliValidationResult =
  { valid: true; startId: string } | { valid: false; message: string };

export function validateMaliProgram(
  nodes: Node<MaliBlockData>[],
  edges: Edge[],
): MaliValidationResult {
  if (nodes.length === 0) {
    return { valid: false, message: "Dodaj blok Start i instrukcje ruchu." };
  }

  const starts = nodes.filter((node) => node.data.instruction === "start");
  if (starts.length !== 1) {
    return {
      valid: false,
      message:
        starts.length === 0
          ? "Dodaj jeden blok Start."
          : "Program może mieć tylko jeden blok Start.",
    };
  }

  const startId = starts[0].id;
  if (!edges.some((edge) => edge.source === startId)) {
    return { valid: false, message: "Połącz blok Start z pierwszą instrukcją." };
  }

  const outgoing = new Map<string, number>();
  for (const edge of edges) {
    outgoing.set(edge.source, (outgoing.get(edge.source) ?? 0) + 1);
  }

  for (const count of outgoing.values()) {
    if (count > 1) {
      return {
        valid: false,
        message: "Na tym etapie każdy blok może mieć tylko jedno następstwo.",
      };
    }
  }

  const visited = new Set<string>();
  let currentId: string | undefined = startId;
  while (currentId) {
    if (visited.has(currentId)) {
      return {
        valid: false,
        message: "Połączenia tworzą pętlę. Usuń powtarzające się połączenie.",
      };
    }
    visited.add(currentId);
    currentId = edges.find((edge) => edge.source === currentId)?.target;
  }

  const orphanIds = nodes.filter((node) => !visited.has(node.id));
  if (orphanIds.length > 0) {
    return { valid: false, message: "Połącz wszystkie bloki z blokiem Start." };
  }

  return { valid: true, startId };
}
