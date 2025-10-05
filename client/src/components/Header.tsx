import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b py-6">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">AI Ad Creative Generator</h1>
            <p className="text-sm text-muted-foreground">Create Instagram-ready ads in seconds</p>
          </div>
        </div>
      </div>
    </header>
  );
}
