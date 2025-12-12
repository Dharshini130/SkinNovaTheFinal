import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const commonSymptoms = [
  "Redness",
  "Itching",
  "Scaling",
  "Swelling",
  "Pain",
  "Burning sensation",
  "Dry skin",
  "Blisters",
  "Rash",
  "Discoloration",
  "Bumps or lesions",
  "Bleeding",
];

export default function SymptomChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

const handleAnalyze = async () => {
  if (selectedSymptoms.length === 0 && !additionalInfo.trim()) {
    toast({
      title: "No symptoms provided",
      description: "Please select at least one symptom or describe your condition",
      variant: "destructive",
    });
    return;
  }

  setIsAnalyzing(true);

  try {
    // Send symptoms to backend
    const res = await fetch("http://localhost:5000/api/symptoms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        symptoms: selectedSymptoms,
        additionalInfo,
      }),
    });

    if (!res.ok) throw new Error("Failed to get prediction");

    const data = await res.json();

    // Pass backend data to results
    navigate("/results", {
      state: {
        result: {
          disease: data.disease,
          confidence: data.confidence,
          severity: data.severity,
          explanations: data.explanations,
        },
        symptoms: selectedSymptoms,
        additionalInfo,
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


  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Symptom Checker</h1>
          <p className="text-muted-foreground text-lg">
            Select your symptoms to receive a preliminary assessment
          </p>
        </div>

        <Card className="p-8">
          <div className="space-y-8">
            <div>
              <Label className="text-lg font-semibold mb-4 block">Common Symptoms</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {commonSymptoms.map((symptom) => (
                  <div
                    key={symptom}
                    className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent/5 transition-colors cursor-pointer"
                    onClick={() => toggleSymptom(symptom)}
                  >
                    <Checkbox
                      checked={selectedSymptoms.includes(symptom)}
                      onCheckedChange={() => toggleSymptom(symptom)}
                    />
                    <Label className="cursor-pointer flex-1">{symptom}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="additional-info" className="text-lg font-semibold mb-4 block">
                Additional Information (Optional)
              </Label>
              <Textarea
                id="additional-info"
                placeholder="Describe when symptoms started, any triggers you've noticed, or other relevant details..."
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                className="min-h-32 resize-none"
              />
            </div>

            {selectedSymptoms.length > 0 && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <p className="text-sm font-medium mb-2">Selected Symptoms ({selectedSymptoms.length}):</p>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <span
                      key={symptom}
                      className="px-3 py-1 bg-accent/10 text-accent-foreground rounded-full text-sm border border-accent/20"
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full bg-accent hover:bg-accent/90 text-white h-12 text-lg"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Symptoms...
                </>
              ) : (
                <>
                  <FileText className="mr-2 h-5 w-5" />
                  Analyze Symptoms
                </>
              )}
            </Button>
          </div>
        </Card>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            This tool provides preliminary assessments only. Always consult a healthcare professional for accurate diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
}
