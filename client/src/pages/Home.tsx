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
    
    // TODO: Replace with actual API call to Gemini
    // Simulate API call for demo
    setTimeout(() => {
      const mockCreatives: Creative[] = [
        { id: '1', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1080&h=1080&fit=crop' },
        { id: '2', imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1080&h=1080&fit=crop' },
        { id: '3', imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1080&h=1080&fit=crop' },
      ];
      setCreatives(mockCreatives);
      setLoading(false);
      toast({
        title: "Success!",
        description: `Generated ${mockCreatives.length} ad creatives`,
      });
    }, 2000);
  };

  const handleDownload = async (creative: Creative) => {
    // TODO: Implement actual download functionality
    console.log('Downloading creative:', creative.id);
    
    try {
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
