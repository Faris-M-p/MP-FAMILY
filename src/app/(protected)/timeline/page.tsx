import { mockTimelineEvents } from "@/mock-data/timeline";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const eventVariant: Record<string, "default" | "pink" | "secondary" | "success"> = {
  birth: "default",
  marriage: "pink",
  death: "secondary",
  achievement: "success",
};

export default function TimelinePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Timeline</h1>
        <p className="text-sm text-slate-500">Birth, marriage, death and achievement milestones.</p>
      </div>
      <div className="space-y-4">
        {mockTimelineEvents.map((event) => (
          <Card key={event.id} className="relative pl-8">
            <span className="absolute left-3 top-8 h-3 w-3 rounded-full bg-blue-600" />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant={eventVariant[event.type]}>{event.type}</Badge>
                <p className="text-sm text-slate-500">{event.date}</p>
              </div>
              <p className="font-semibold">{event.title}</p>
              <p className="text-sm text-slate-600">{event.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
