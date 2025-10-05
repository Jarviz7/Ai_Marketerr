import { Textarea } from "@/components/ui/textarea";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export default function PromptInput({
  value,
  onChange,
  maxLength = 500,
}: PromptInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        Creative Direction
      </label>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe your ad creative vision... (e.g., 'Lifestyle shot with urban background, vibrant colors, energetic mood')"
        className="min-h-32 resize-none"
        maxLength={maxLength}
        data-testid="input-prompt"
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Provide details about style, mood, background, and colors
        </p>
        <p className="text-xs text-muted-foreground" data-testid="text-character-count">
          {value.length}/{maxLength}
        </p>
      </div>
    </div>
  );
}
