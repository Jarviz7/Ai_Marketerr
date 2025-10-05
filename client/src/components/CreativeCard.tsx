import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CreativeCardProps {
  imageUrl: string;
  index: number;
  onDownload: () => void;
}

export default function CreativeCard({
  imageUrl,
  index,
  onDownload,
}: CreativeCardProps) {
  return (
    <Card className="group relative overflow-hidden p-0" data-testid={`card-creative-${index}`}>
      <div className="aspect-square overflow-hidden">
        <img
          src={imageUrl}
          alt={`Ad Creative ${index + 1}`}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          data-testid={`img-creative-${index}`}
        />
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
        <Button
          size="lg"
          variant="secondary"
          onClick={onDownload}
          className="bg-background/90 backdrop-blur-sm"
          data-testid={`button-download-${index}`}
        >
          <Download className="h-5 w-5" />
          Download
        </Button>
      </div>
    </Card>
  );
}
