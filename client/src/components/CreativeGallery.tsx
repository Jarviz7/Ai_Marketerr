import CreativeCard from "./CreativeCard";
import { Card } from "@/components/ui/card";

interface Creative {
  id: string;
  imageUrl: string;
}

interface CreativeGalleryProps {
  creatives: Creative[];
  onDownload: (creative: Creative) => void;
  loading?: boolean;
}

export default function CreativeGallery({
  creatives,
  onDownload,
  loading = false,
}: CreativeGalleryProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">Generating Your Creatives...</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="aspect-square animate-pulse bg-muted" data-testid={`skeleton-creative-${i}`} />
          ))}
        </div>
      </div>
    );
  }

  if (creatives.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Your Ad Creatives</h2>
        <p className="text-sm text-muted-foreground" data-testid="text-creative-count">
          {creatives.length} {creatives.length === 1 ? "creative" : "creatives"} generated
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {creatives.map((creative, index) => (
          <CreativeCard
            key={creative.id}
            imageUrl={creative.imageUrl}
            index={index}
            onDownload={() => onDownload(creative)}
          />
        ))}
      </div>
    </div>
  );
}
