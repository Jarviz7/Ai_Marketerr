import { Upload, X, Image as ImageIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  label: string;
  description: string;
  onImageSelect: (file: File | null) => void;
  selectedImage: File | null;
  accept?: string;
  maxSize?: number;
}

export default function ImageUpload({
  label,
  description,
  onImageSelect,
  selectedImage,
  accept = "image/png,image/jpeg",
  maxSize = 5,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file: File | null) => {
    setError("");
    
    if (!file) {
      onImageSelect(null);
      setPreview(null);
      return;
    }

    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    if (!file.type.match(/^image\/(png|jpeg|jpg)$/)) {
      setError("Only PNG and JPEG images are allowed");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onImageSelect(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileChange(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleFileChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative min-h-48 cursor-pointer rounded-lg border-2 border-dashed transition-colors hover-elevate ${
          isDragging
            ? "border-primary bg-primary/5"
            : error
            ? "border-destructive"
            : preview
            ? "border-border"
            : "border-border"
        }`}
        data-testid={`upload-${label.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          className="hidden"
          data-testid={`input-${label.toLowerCase().replace(/\s+/g, '-')}`}
        />
        
        {preview ? (
          <div className="relative h-full w-full p-4">
            <img
              src={preview}
              alt="Preview"
              className="h-full w-full object-contain"
              data-testid={`preview-${label.toLowerCase().replace(/\s+/g, '-')}`}
            />
            <Button
              size="icon"
              variant="destructive"
              className="absolute right-6 top-6"
              onClick={handleRemove}
              data-testid={`button-remove-${label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex min-h-48 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Drop your image here or click to browse
              </p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ImageIcon className="h-3 w-3" />
              <span>PNG, JPEG (max {maxSize}MB)</span>
            </div>
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm text-destructive" data-testid={`error-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {error}
        </p>
      )}
    </div>
  );
}
