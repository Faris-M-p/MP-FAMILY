import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { mockGalleryItems } from "@/mock-data/gallery";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function GalleryPage() {
  const albums = Array.from(new Set(mockGalleryItems.map((item) => item.album)));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Gallery</h1>
        <p className="text-sm text-slate-500">Family albums, photos and videos using mock assets.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {albums.map((album) => (
          <Badge key={album} variant="secondary">
            {album}
          </Badge>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {mockGalleryItems.map((item) => (
          <Card key={item.id} className="overflow-hidden p-0">
            <div className="relative h-48">
              <Image
                src={`${item.thumbnail}?auto=format&fit=crop&w=620&q=80`}
                alt={item.title}
                fill
                className="object-cover"
              />
              {item.type === "video" ? (
                <PlayCircle className="absolute left-3 top-3 h-7 w-7 rounded-full bg-white/90 p-1 text-blue-700" />
              ) : null}
            </div>
            <div className="p-4">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-500">{item.album}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
