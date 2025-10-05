import { useState } from "react";
import Header from "@/components/Header";
import ImageUpload from "@/components/ImageUpload";
import PromptInput from "@/components/PromptInput";
import GenerateButton from "@/components/GenerateButton";
import CreativeGallery from "@/components/CreativeGallery";
import { useToast } from "@/hooks/use-toast";

interface Creative {
  id: string;
  imageUrl: string;
}

export default function Home() {
  const [modelImage, setModelImage] = useState<File | null>(null);
  const [productImage, setProductImage] = useState<File | null>(null);
  const [prompt, setPrompt] = useState("");
  const [creatives, setCreatives] = useState<Creative[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!modelImage || !productImage) {
      toast({
        title: "Missing Images",
        description: "Please upload both model and product images",
        variant: "destructive",
      });
      return;
    }

    if (!prompt.trim()) {
      toast({
        title: "Missing Prompt",
        description: "Please provide a creative direction",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append("modelImage", modelImage);
      formData.append("productImage", productImage);
      formData.append("prompt", prompt);
      formData.append("count", "3");

      const response = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate creatives");
      }

      const data = await response.json();
      setCreatives(data.creatives);
      
      toast({
        title: "Success!",
        description: `Generated ${data.creatives.length} ad creatives`,
      });
    } catch (error) {
      console.error("Generation error:", error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Could not generate creatives",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (creative: Creative) => {
    try {
      // If it's a data URL (base64), convert it directly
      if (creative.imageUrl.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = creative.imageUrl;
        a.download = `ad-creative-${creative.id}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        // For regular URLs, fetch and download
        const response = await fetch(creative.imageUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ad-creative-${creative.id}.jpg`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
      
      toast({
        title: "Downloaded",
        description: "Creative downloaded successfully",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not download the creative",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="mx-auto max-w-6xl space-y-12">
          {/* Upload Section */}
          <section className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Upload Images</h2>
              <p className="text-sm text-muted-foreground">
                Upload your model and product images to get started
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <ImageUpload
                label="Model Image"
                description="Upload a photo of your model"
                onImageSelect={setModelImage}
                selectedImage={modelImage}
              />
              <ImageUpload
                label="Product Image"
                description="Upload a photo of your product"
                onImageSelect={setProductImage}
                selectedImage={productImage}
              />
            </div>
          </section>

          {/* Prompt Section */}
          <section className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Creative Direction</h2>
              <p className="text-sm text-muted-foreground">
                Describe how you want your ad creative to look
              </p>
            </div>
            <PromptInput value={prompt} onChange={setPrompt} />
          </section>

          {/* Generate Button */}
          <section className="flex justify-center py-6">
            <GenerateButton
              onClick={handleGenerate}
              disabled={!modelImage || !productImage || !prompt.trim()}
              loading={loading}
            />
          </section>

          {/* Results Section */}
          {(creatives.length > 0 || loading) && (
            <section className="pt-8">
              <CreativeGallery
                creatives={creatives}
                onDownload={handleDownload}
                loading={loading}
              />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
