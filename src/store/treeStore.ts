"use client";

import { create } from "zustand";

interface TreeState {
  expandedNodes: string[];
  search: string;
  setSearch: (value: string) => void;
  toggleExpandedNode: (id: string) => void;
  expandAll: (ids: string[]) => void;
  collapseAll: () => void;
}

export const useTreeStore = create<TreeState>((set) => ({
  expandedNodes: [],
  search: "",
  setSearch: (value) => set({ search: value }),
  toggleExpandedNode: (id) =>
    set((state) => ({
      expandedNodes: state.expandedNodes.includes(id)
        ? state.expandedNodes.filter((item) => item !== id)
        : [...state.expandedNodes, id],
    })),
  expandAll: (ids) => set({ expandedNodes: ids }),
  collapseAll: () => set({ expandedNodes: [] }),
}));
