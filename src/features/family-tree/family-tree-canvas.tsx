"use client";

import { useMemo, useState } from "react";
import {
  Background,
  Controls,
  MiniMap,
  type Edge,
  type Node,
  type ReactFlowInstance,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Search, ZoomIn, ZoomOut, Maximize2, Minimize2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTreeStore } from "@/store/treeStore";
import { FamilyNode } from "./family-node";
import { TreeNodeData } from "@/types";

const initialNodes: Node<TreeNodeData>[] = [
  { id: "m1", type: "familyNode", position: { x: 300, y: 0 }, data: { memberId: "m1", generation: 1, isRoot: true } },
  { id: "m2", type: "familyNode", position: { x: 580, y: 0 }, data: { memberId: "m2", generation: 1, isRoot: true } },
  { id: "m3", type: "familyNode", position: { x: 120, y: 220 }, data: { memberId: "m3", generation: 2 } },
  { id: "m4", type: "familyNode", position: { x: 400, y: 220 }, data: { memberId: "m4", generation: 2 } },
  { id: "m5", type: "familyNode", position: { x: 680, y: 220 }, data: { memberId: "m5", generation: 2 } },
  { id: "m6", type: "familyNode", position: { x: 960, y: 220 }, data: { memberId: "m6", generation: 2 } },
  { id: "m7", type: "familyNode", position: { x: 1240, y: 220 }, data: { memberId: "m7", generation: 2 } },
  { id: "m8", type: "familyNode", position: { x: 1520, y: 220 }, data: { memberId: "m8", generation: 2 } },
  { id: "m9", type: "familyNode", position: { x: 260, y: 460 }, data: { memberId: "m9", generation: 3 } },
  { id: "m10", type: "familyNode", position: { x: 520, y: 460 }, data: { memberId: "m10", generation: 3 } },
  { id: "m11", type: "familyNode", position: { x: 820, y: 460 }, data: { memberId: "m11", generation: 3 } },
  { id: "m12", type: "familyNode", position: { x: 1360, y: 460 }, data: { memberId: "m12", generation: 3 } },
];

const initialEdges: Edge[] = [
  { id: "e-m1-m2", source: "m1", target: "m2", animated: false, style: { stroke: "#1d4ed8", strokeWidth: 3 } },
  { id: "e-m3-m4", source: "m3", target: "m4", style: { stroke: "#1d4ed8", strokeWidth: 3 } },
  { id: "e-m5-m6", source: "m5", target: "m6", style: { stroke: "#1d4ed8", strokeWidth: 3 } },
  { id: "e-m7-m8", source: "m7", target: "m8", style: { stroke: "#1d4ed8", strokeWidth: 3 } },
  { id: "e-m1-m3", source: "m1", target: "m3", style: { stroke: "#64748b" } },
  { id: "e-m1-m5", source: "m1", target: "m5", style: { stroke: "#64748b" } },
  { id: "e-m1-m7", source: "m1", target: "m7", style: { stroke: "#64748b" } },
  { id: "e-m3-m9", source: "m3", target: "m9", style: { stroke: "#64748b" } },
  { id: "e-m4-m10", source: "m4", target: "m10", style: { stroke: "#64748b" } },
  { id: "e-m5-m11", source: "m5", target: "m11", style: { stroke: "#64748b" } },
  { id: "e-m7-m12", source: "m7", target: "m12", style: { stroke: "#64748b" } },
];

const nodeTypes = { familyNode: FamilyNode };

function FamilyTreeInner() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [flowRef, setFlowRef] = useState<ReactFlowInstance | null>(null);
  const [full, setFull] = useState(false);
  const { search, setSearch, expandAll, collapseAll } = useTreeStore();

  const filteredNodes = useMemo(() => {
    if (!search) return nodes;
    const query = search.toLowerCase();
    return nodes.filter((node) => String(node.data?.memberId ?? "").toLowerCase().includes(query));
  }, [nodes, search]);

  return (
    <div className={full ? "fixed inset-4 z-50 rounded-xl border bg-white" : "h-[75vh] rounded-xl border bg-white"}>
      <div className="flex flex-wrap items-center gap-2 border-b p-3">
        <div className="relative w-64">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
          <Input className="pl-8" placeholder="Search Member" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm" onClick={() => flowRef?.zoomIn()}>
          <ZoomIn className="mr-1 h-4 w-4" /> Zoom In
        </Button>
        <Button variant="outline" size="sm" onClick={() => flowRef?.zoomOut()}>
          <ZoomOut className="mr-1 h-4 w-4" /> Zoom Out
        </Button>
        <Button variant="outline" size="sm" onClick={() => flowRef?.fitView()}>
          Fit Screen
        </Button>
        <Button variant="outline" size="sm" onClick={() => expandAll(nodes.map((n) => String(n.id)))}>
          Expand Branch
        </Button>
        <Button variant="outline" size="sm" onClick={collapseAll}>
          Collapse Branch
        </Button>
        <Button variant="outline" size="sm" onClick={() => setFull((s) => !s)}>
          {full ? <Minimize2 className="mr-1 h-4 w-4" /> : <Maximize2 className="mr-1 h-4 w-4" />}
          Fullscreen
        </Button>
      </div>
      <ReactFlow
        nodes={filteredNodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onInit={setFlowRef}
        onConnect={(connection) => setEdges((eds) => addEdge(connection, eds))}
        nodeTypes={nodeTypes}
        fitView
      >
        <MiniMap zoomable pannable />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export function FamilyTreeCanvas() {
  return (
    <ReactFlowProvider>
      <FamilyTreeInner />
    </ReactFlowProvider>
  );
}
