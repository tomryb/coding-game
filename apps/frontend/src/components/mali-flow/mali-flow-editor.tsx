"use client";

import {
  addEdge,
  Background,
  type Connection,
  Controls,
  type Edge,
  type Node,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSaveProgressMutation } from "@/store/api";
import { type MaliProgramFrame, runMaliProgram } from "./domain/mali-program-interpreter";
import { type MaliBlockNode, MaliFlowNode } from "./mali-flow-node";
import { MaliFlowToolbar } from "./mali-flow-toolbar";
import type { MaliBlockCategory, MaliBlockData } from "./mali-flow-types";
import { MaliHistoryControls } from "./mali-history-controls";

const initialNodes: MaliBlockNode[] = [
  {
    id: "mali-start",
    type: "maliBlock",
    position: { x: 170, y: 30 },
    data: { label: "Start", category: "start", instruction: "start" },
  },
  {
    id: "mali-move",
    type: "maliBlock",
    position: { x: 170, y: 170 },
    data: { label: "Idź do przodu", category: "movement", instruction: "move-forward" },
  },
];

const initialEdges: Edge[] = [{ id: "mali-start-edge", source: "mali-start", target: "mali-move" }];

const nodeTypes = { maliBlock: MaliFlowNode };

export function MaliFlowEditor() {
  const { t } = useTranslation();
  const [saveProgress] = useSaveProgressMutation();
  const [attempts, setAttempts] = useState(0);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<MaliBlockData>>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [past, setPast] = useState<Array<{ nodes: Node<MaliBlockData>[]; edges: Edge[] }>>([]);
  const [future, setFuture] = useState<Array<{ nodes: Node<MaliBlockData>[]; edges: Edge[] }>>([]);
  const [frames, setFrames] = useState<MaliProgramFrame[]>([
    { x: 0, y: 0, direction: "east", label: "Start" },
  ]);
  const [frameIndex, setFrameIndex] = useState(0);
  const [message, setMessage] = useState(t("editor.defaultMessage"));

  useEffect(() => {
    if (frameIndex >= frames.length - 1) return;
    const timer = window.setTimeout(() => setFrameIndex((current) => current + 1), 600);
    return () => window.clearTimeout(timer);
  }, [frameIndex, frames.length]);

  const takeSnapshot = useCallback(() => {
    setPast((current) => [
      ...current.slice(-99),
      {
        nodes: nodes.map((node) => ({ ...node, data: { ...node.data } })),
        edges: edges.map((edge) => ({ ...edge })),
      },
    ]);
    setFuture([]);
  }, [edges, nodes]);

  const onConnect = useCallback(
    (connection: Connection) => {
      takeSnapshot();
      setEdges((current) => addEdge(connection, current));
    },
    [setEdges, takeSnapshot],
  );

  const addBlock = useCallback(
    (
      category: MaliBlockCategory,
      label: string,
      instruction: MaliBlockData["instruction"],
      repeatCount?: number,
    ) => {
      takeSnapshot();
      const id = `mali-block-${nodes.length + 1}-${Date.now()}`;
      setNodes((current) => [
        ...current,
        {
          id,
          type: "maliBlock",
          position: { x: 80 + current.length * 55, y: 300 },
          data: { label, category, instruction, repeatCount },
        },
      ]);
    },
    [nodes.length, setNodes, takeSnapshot],
  );

  const undo = useCallback(() => {
    const snapshot = past.at(-1);
    if (!snapshot) return;
    setFuture((current) => [
      ...current,
      { nodes: nodes.map((node) => ({ ...node })), edges: edges.map((edge) => ({ ...edge })) },
    ]);
    setPast((current) => current.slice(0, -1));
    setNodes(snapshot.nodes);
    setEdges(snapshot.edges);
  }, [edges, nodes, past, setEdges, setNodes]);

  const redo = useCallback(() => {
    const snapshot = future.at(-1);
    if (!snapshot) return;
    setPast((current) => [
      ...current,
      { nodes: nodes.map((node) => ({ ...node })), edges: edges.map((edge) => ({ ...edge })) },
    ]);
    setFuture((current) => current.slice(0, -1));
    setNodes(snapshot.nodes);
    setEdges(snapshot.edges);
  }, [edges, future, nodes, setEdges, setNodes]);

  const runProgram = useCallback(() => {
    setAttempts((current) => current + 1);
    const result = runMaliProgram(nodes, edges);
    setMessage(result.message);
    setFrames(
      result.frames.length > 0
        ? result.frames
        : [{ x: 0, y: 0, direction: "east", label: "Start" }],
    );
    setFrameIndex(0);
    if (result.succeeded) {
      void saveProgress({
        childId: "demo-child",
        lessonSlug: "sequence",
        completed: true,
        attempts: Math.min(attempts + 1, 100),
        stars: 3,
      });
    }
  }, [attempts, edges, nodes, saveProgress]);

  const currentFrame = frames[frameIndex];

  return (
    <section
      aria-label={t("editor.title")}
      className="grid min-h-[520px] gap-4 rounded-[28px] border border-[#DCE5F2] bg-white p-4 lg:grid-cols-[220px_1fr_280px]"
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
      }}
      onDrop={(event) => {
        event.preventDefault();
        const rawBlock = event.dataTransfer.getData("application/mali-block");
        if (!rawBlock) return;
        let block: {
          category: MaliBlockCategory;
          label: string;
          instruction: MaliBlockData["instruction"];
          repeatCount?: number;
        };
        try {
          block = JSON.parse(rawBlock);
        } catch {
          return;
        }
        addBlock(block.category, block.label, block.instruction, block.repeatCount);
      }}
    >
      <MaliFlowToolbar onAddBlock={addBlock} />
      <div className="h-[480px] overflow-hidden rounded-2xl border border-[#DCE5F2] bg-[#F3F7FF]">
        <div className="flex items-center justify-between px-3 py-2">
          <MaliHistoryControls
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            onUndo={undo}
            onRedo={redo}
          />
          <button
            type="button"
            onClick={runProgram}
            className="rounded-xl bg-[#2F66D4] px-4 py-2 font-black text-white"
          >
            {t("editor.run")}
          </button>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          aria-label={t("editor.areaLabel")}
        >
          <Background />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
      <aside
        aria-label={t("editor.preview")}
        className="rounded-2xl border border-[#DCE5F2] bg-white p-4"
      >
        <h2 className="text-lg font-black text-[#24324A]">{t("editor.preview")}</h2>
        <div
          className="relative mt-4 grid h-64 grid-cols-4 grid-rows-3 overflow-hidden rounded-2xl bg-[#F3F7FF]"
          role="img"
          aria-label={`${t("editor.previewPosition")}: ${currentFrame.x}, ${currentFrame.y}`}
        >
          <div
            className="absolute flex h-12 w-12 items-center justify-center rounded-xl text-3xl transition-all duration-500"
            style={{
              left: `${Math.min(Math.max(currentFrame.x, 0), 3) * 25 + 5}%`,
              top: `${Math.min(Math.max(currentFrame.y, 0), 2) * 33 + 8}%`,
            }}
            role="img"
            aria-label={t("editor.robot")}
          >
            🤖
          </div>
          <div className="absolute right-3 top-3 text-4xl" role="img" aria-label={t("editor.star")}>
            ⭐
          </div>
        </div>
        <p className="mt-4 text-sm font-black text-[#24324A]">{currentFrame.label}</p>
        <p className="mt-2 text-sm leading-6 text-[#66758D]" aria-live="polite">
          {message}
        </p>
      </aside>
    </section>
  );
}
