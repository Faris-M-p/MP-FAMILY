import { Relationship } from "@/types";

export const mockRelationships: Relationship[] = [
  { id: "r1", fromMemberId: "m1", toMemberId: "m2", type: "spouse", label: "Married" },
  { id: "r2", fromMemberId: "m1", toMemberId: "m3", type: "child" },
  { id: "r3", fromMemberId: "m2", toMemberId: "m3", type: "child" },
  { id: "r4", fromMemberId: "m1", toMemberId: "m5", type: "child" },
  { id: "r5", fromMemberId: "m2", toMemberId: "m5", type: "child" },
  { id: "r6", fromMemberId: "m1", toMemberId: "m7", type: "child" },
  { id: "r7", fromMemberId: "m2", toMemberId: "m7", type: "child" },
  { id: "r8", fromMemberId: "m3", toMemberId: "m4", type: "spouse", label: "Married" },
  { id: "r9", fromMemberId: "m5", toMemberId: "m6", type: "spouse", label: "Married" },
  { id: "r10", fromMemberId: "m7", toMemberId: "m8", type: "spouse", label: "Married" },
  { id: "r11", fromMemberId: "m3", toMemberId: "m9", type: "child" },
  { id: "r12", fromMemberId: "m4", toMemberId: "m9", type: "child" },
  { id: "r13", fromMemberId: "m3", toMemberId: "m10", type: "child" },
  { id: "r14", fromMemberId: "m4", toMemberId: "m10", type: "child" },
  { id: "r15", fromMemberId: "m5", toMemberId: "m11", type: "child" },
  { id: "r16", fromMemberId: "m6", toMemberId: "m11", type: "child" },
  { id: "r17", fromMemberId: "m7", toMemberId: "m12", type: "child" },
  { id: "r18", fromMemberId: "m8", toMemberId: "m12", type: "child" },
];
