"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type ReactFlowInstance,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Maximize2, Minimize2, Search, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTreeStore } from "@/store/treeStore";
import { useMemberStore } from "@/store/memberStore";
import { MemberAction, TreeNodeData } from "@/types";
import { FamilyNode } from "./family-node";
import { mockRelationships } from "@/mock-data/relationships";

interface FamilyTreeCanvasProps {
  onNodeAction: (action: MemberAction, memberId: string) => void;
}

const nodeTypes = { familyNode: FamilyNode };

function FamilyTreeInner({ onNodeAction }: FamilyTreeCanvasProps) {
  const members = useMemberStore((state) => state.members);
  const memberById = useMemo(
    () => new Map(members.map((member) => [member.id, member])),
    [members]
  );
  const [full, setFull] = useState(false);
  const [flowRef, setFlowRef] = useState<ReactFlowInstance | null>(null);
  const [showConnections, setShowConnections] = useState(true);
  const { search, setSearch, expandAll, collapseAll } = useTreeStore();

  const allNodes = useMemo<Node<TreeNodeData>[]>(() => {
    const sorted = [...members].sort(
      (a, b) => a.generation - b.generation || a.fullName.localeCompare(b.fullName)
    );
    const colGap = 280;
    const rowGap = 170;
    const cols = 5;

    return sorted.map((member, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return {
        id: member.id,
        type: "familyNode",
        position: { x: col * colGap, y: row * rowGap },
        data: {
          memberId: member.id,
          generation: member.generation,
          isRoot: member.generation === 1,
          onAction: onNodeAction,
        },
      };
    });
  }, [members, onNodeAction]);

  const allEdges = useMemo<Edge[]>(() => {
    const ids = new Set(members.map((member) => member.id));
    return mockRelationships
      .filter((relation) => ids.has(relation.fromMemberId) && ids.has(relation.toMemberId))
      .map((relation) => ({
        id: relation.id,
        source: relation.fromMemberId,
        target: relation.toMemberId,
        label: relation.label,
      }));
  }, [members]);

  const [nodes, setNodes, onNodesChange] = useNodesState(allNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(allEdges);

  useEffect(() => {
    setNodes(allNodes);
  }, [allNodes, setNodes]);

  useEffect(() => {
    setEdges(allEdges);
  }, [allEdges, setEdges]);

  const filteredNodeIds = useMemo(() => {
    if (!search) return new Set(nodes.map((node) => node.id));
    const query = search.toLowerCase();
    const visibleIds = new Set<string>();

    nodes.forEach((node) => {
      const memberId = (node.data as TreeNodeData | undefined)?.memberId;
      const member = memberId ? memberById.get(memberId) : null;
      if (member?.fullName.toLowerCase().includes(query)) visibleIds.add(node.id);
    });
    return visibleIds;
  }, [memberById, nodes, search]);

  const filteredNodes = useMemo(
    () => nodes.filter((node) => filteredNodeIds.has(node.id)),
    [filteredNodeIds, nodes]
  );
  const filteredEdges = useMemo(
    () =>
      (showConnections ? edges : []).filter(
        (edge) => filteredNodeIds.has(edge.source) && filteredNodeIds.has(edge.target)
      ),
    [edges, filteredNodeIds, showConnections]
  );

  const memberNodeIds = useMemo(
    () => nodes.filter((node) => node.type === "familyNode").map((node) => String(node.id)),
    [nodes]
  );

  const collapseTree = () => {
    collapseAll();
    setShowConnections(false);
  };

  const expandTree = () => {
    expandAll(memberNodeIds);
    setShowConnections(true);
    flowRef?.fitView({ padding: 0.2, duration: 500 });
  };

  return (
    <div className={full ? "fixed inset-4 z-50 rounded-xl border bg-white" : "h-[76vh] rounded-xl border bg-white"}>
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
        <Button variant="outline" size="sm" onClick={() => flowRef?.fitView({ padding: 0.2 })}>
          Fit Screen
        </Button>
        <Button variant="outline" size="sm" onClick={expandTree}>
          Expand Branch
        </Button>
        <Button variant="outline" size="sm" onClick={collapseTree}>
          Collapse Branch
        </Button>
        <Button variant="outline" size="sm" onClick={() => setFull((s) => !s)}>
          {full ? <Minimize2 className="mr-1 h-4 w-4" /> : <Maximize2 className="mr-1 h-4 w-4" />}
          Fullscreen
        </Button>
      </div>

      <ReactFlow
        nodes={filteredNodes}
        edges={filteredEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onInit={setFlowRef}
        onConnect={() => undefined}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
      >
        <MiniMap zoomable pannable />
        <Controls />
        <Background gap={18} size={1} />
      </ReactFlow>
    </div>
  );
}

export function FamilyTreeCanvas({ onNodeAction }: FamilyTreeCanvasProps) {
  return (
    <ReactFlowProvider>
      <FamilyTreeInner onNodeAction={onNodeAction} />
    </ReactFlowProvider>
  );
}
