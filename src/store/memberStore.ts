"use client";

import { create } from "zustand";
import { Member } from "@/types";
import { mockMembers } from "@/mock-data/members";

interface MemberState {
  members: Member[];
  addMember: (member: Member) => void;
  updateMember: (member: Member) => void;
  deleteMember: (memberId: string) => void;
}

export const useMemberStore = create<MemberState>((set) => ({
  members: mockMembers,
  addMember: (member) => set((state) => ({ members: [...state.members, member] })),
  updateMember: (member) =>
    set((state) => ({
      members: state.members.map((m) => (m.id === member.id ? member : m)),
    })),
  deleteMember: (memberId) =>
    set((state) => ({
      members: state.members.filter((m) => m.id !== memberId),
    })),
}));
