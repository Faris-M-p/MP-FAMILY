import { DashboardSummary } from "@/types";

export const mockDashboardSummary: DashboardSummary = {
  totalMembers: 128,
  totalFamilies: 18,
  totalGenerations: 5,
  livingMembers: 104,
  deceasedMembers: 24,
  birthdaysThisMonth: 9,
  recentAdditions: 5,
  memberGrowth: [
    { month: "Jan", value: 90 },
    { month: "Feb", value: 96 },
    { month: "Mar", value: 101 },
    { month: "Apr", value: 108 },
    { month: "May", value: 116 },
    { month: "Jun", value: 128 },
  ],
  generationSpread: [
    { label: "Gen 1", value: 8 },
    { label: "Gen 2", value: 22 },
    { label: "Gen 3", value: 44 },
    { label: "Gen 4", value: 36 },
    { label: "Gen 5", value: 18 },
  ],
};
