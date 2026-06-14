"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardSummary } from "@/services/dashboardService";

const statKeys = [
  { key: "totalMembers", label: "Total Members" },
  { key: "totalFamilies", label: "Total Families" },
  { key: "totalGenerations", label: "Total Generations" },
  { key: "livingMembers", label: "Living Members" },
  { key: "deceasedMembers", label: "Deceased Members" },
  { key: "birthdaysThisMonth", label: "Birthdays This Month" },
  { key: "recentAdditions", label: "Recent Additions" },
] as const;

export function DashboardOverview() {
  const { data } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: getDashboardSummary,
  });

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statKeys.map((item) => (
          <Card key={item.key}>
            <CardHeader>
              <CardDescription>{item.label}</CardDescription>
              <CardTitle>{data[item.key]}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Member Growth</CardTitle>
            <CardDescription>Dummy monthly growth chart</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-3">
              {data.memberGrowth.map((point) => (
                <div key={point.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t bg-blue-500" style={{ height: `${point.value / 1.8}px` }} />
                  <span className="text-xs text-slate-500">{point.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Generation Spread</CardTitle>
            <CardDescription>Distribution across generations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.generationSpread.map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
