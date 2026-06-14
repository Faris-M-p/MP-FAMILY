import Image from "next/image";
import { notFound } from "next/navigation";
import { mockMembers } from "@/mock-data/members";
import { mockTimelineEvents } from "@/mock-data/timeline";
import { mockGalleryItems } from "@/mock-data/gallery";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

export default async function MemberProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const member = mockMembers.find((m) => m.id === id);
  if (!member) return notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Image
          src={`${member.avatar}?auto=format&fit=crop&w=220&q=80`}
          alt={member.fullName}
          width={68}
          height={68}
          className="h-16 w-16 rounded-full object-cover"
        />
        <div>
          <h1 className="text-2xl font-semibold">{member.fullName}</h1>
          <p className="text-sm text-slate-500">{member.occupation}</p>
        </div>
      </div>
      <Tabs defaultValue="personal">
        <TabsList>
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="family">Family</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>
        <TabsContent value="personal">
          <Card className="grid gap-2">
            <p>Email: {member.email}</p>
            <p>Phone: {member.phone}</p>
            <p>Address: {member.address}</p>
            <p>Biography: {member.biography}</p>
          </Card>
        </TabsContent>
        <TabsContent value="family">
          <Card>
            <p>Generation: {member.generation}</p>
            <p>Family ID: {member.familyId}</p>
            <p>Status: {member.livingStatus}</p>
          </Card>
        </TabsContent>
        <TabsContent value="events">
          <Card className="space-y-2">
            {mockTimelineEvents
              .filter((event) => event.memberId === member.id)
              .map((event) => (
                <p key={event.id}>
                  {event.date} - {event.title}
                </p>
              ))}
          </Card>
        </TabsContent>
        <TabsContent value="gallery">
          <Card className="space-y-2">
            {mockGalleryItems.slice(0, 3).map((item) => (
              <p key={item.id}>{item.title}</p>
            ))}
          </Card>
        </TabsContent>
        <TabsContent value="documents">
          <Card>
            <p className="text-sm text-slate-500">No documents connected yet (mock placeholder).</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
