import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, X, Loader2, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function ImageUpload() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPG or PNG image",
        variant: "destructive",
      });
    }
  }, [toast]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

 const handleAnalyze = async () => {
  if (!imageFile) return;

  setIsAnalyzing(true);

  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    // Send image to backend
    const res = await fetch("http://localhost:5000/api/image", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Failed to get prediction");

    const data = await res.json();

    // Use all backend fields (disease, confidence, severity, explanations)
    navigate("/results", {
      state: {
        result: {
          disease: data.disease,
          confidence: data.confidence,
          severity: data.severity,
          explanations: data.explanations,
        },
        imagePreview,
      },
    });
  } catch (error) {
    toast({
      title: "Analysis failed",
      description: "Please try again later",
      variant: "destructive",
    });
  } finally {
    setIsAnalyzing(false);
  }
};


  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Upload Skin Image</h1>
          <p className="text-muted-foreground text-lg">
            Upload a clear photo of the affected skin area for AI analysis
          </p>
        </div>

        <Card className="p-8">
          {!imagePreview ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={cn(
                "border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer",
                isDragging ? "border-accent bg-accent/5 scale-[1.02]" : "border-border hover:border-accent/50"
              )}
            >
              <input
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent/50 flex items-center justify-center mb-4">
                  <Upload className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Drag & drop your image here</h3>
                <p className="text-muted-foreground mb-4">or click to browse</p>
                <p className="text-sm text-muted-foreground">Supports JPG and PNG (max 10MB)</p>
              </label>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden bg-muted">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-auto max-h-96 object-contain"
                />
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-4 right-4"
                  onClick={clearImage}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Important Guidelines:</p>
                  <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Ensure good lighting for clear visibility</li>
                    <li>Capture the affected area from a close distance</li>
                    <li>Avoid blur or excessive shadows</li>
                  </ul>
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full bg-accent hover:bg-accent/90 text-white h-12 text-lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing Image...
                  </>
                ) : (
                  "Analyze Image"
                )}
              </Button>
            </div>
          )}
        </Card>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            Your privacy is our priority. All images are processed securely and not stored permanently.
          </p>
        </div>
      </div>
    </div>
  );
}
