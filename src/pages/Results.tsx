import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  MessageSquare,
  MapPin,
  Save,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  // result, imagePreview, symptoms are passed by upload/symptom modules
  const { result, imagePreview, symptoms } = location.state || {};
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  // If opened without data → redirect home
  useEffect(() => {
    if (!result) navigate("/");
  }, [result, navigate]);

  if (!result) return null;

  const confidencePercent = Math.round(result.confidence * 100);

  const severityColor =
    {
      Mild: "bg-success/10 text-success border-success/20",
      Moderate: "bg-warning/10 text-warning border-warning/20",
      Severe: "bg-destructive/10 text-destructive border-destructive/20",
    }[result.severity] || "bg-muted";

  // ----------------------------
  // SAVE TO HISTORY (Backend)
  // ----------------------------
  const handleSave = async () => {
    if (saved || saving) return;

    setSaving(true);

    try {
      const response = await fetch("http://localhost:5000/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          disease: result.disease,
          confidence: result.confidence,
          severity: result.severity,
          explanations: result.explanations,
          symptoms: symptoms || [],
          image: imagePreview || null,
          timestamp: Date.now(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save history");
      }

      setSaved(true);
    } catch (error) {
      console.error("Error saving history:", error);
      alert("Failed to save result. Try again.");
    } finally {
      setSaving(false);
    }
  };

  // ----------------------------
  // UI Rendering
  // ----------------------------

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent/50 mb-4">
            <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Analysis Complete</h1>
          <p className="text-muted-foreground">
            Here are your preliminary results
          </p>
        </div>

        <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          {/* Result Card */}
          <Card className="p-8">
            <div className="space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{result.disease}</h2>
                  <Badge variant="outline" className={severityColor}>
                    Severity: {result.severity}
                  </Badge>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={saved || saving}
                  onClick={handleSave}
                  className="gap-2"
                >
                  <Save className="h-4 w-4" />
                  {saved ? "Saved" : saving ? "Saving..." : "Save to History"}
                </Button>
              </div>

              {/* Confidence */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Confidence Level</span>
                  <span className="text-sm font-bold text-accent">{confidencePercent}%</span>
                </div>
                <Progress value={confidencePercent} className="h-3" />
              </div>

              {/* Observations */}
              {result.explanations?.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Info className="h-5 w-5 text-accent" />
                    Key Observations
                  </h3>
                  <ul className="space-y-2">
                    {result.explanations.map((explanation, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span>{explanation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>

          {/* Image Preview */}
          {imagePreview && (
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Analyzed Image</h3>
              <img
                src={imagePreview}
                alt="Analyzed"
                className="w-full rounded-lg max-h-64 object-contain bg-muted"
              />
            </Card>
          )}

          {/* Symptoms */}
          {symptoms?.length > 0 && (
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Reported Symptoms</h3>
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom, index) => (
                  <Badge key={index} variant="secondary">
                    {symptom}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {/* Recommendations */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">General Care Recommendations</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                Keep the affected area clean and dry
              </li>

              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                Avoid scratching or picking the area
              </li>

              {result.severity !== "Mild" && (
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                  <span className="font-medium text-accent">
                    We recommend consulting a dermatologist for treatment.
                  </span>
                </li>
              )}
            </ul>
          </Card>

          {/* Warning */}
          <Card className="p-6 bg-accent/5 border-accent/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-accent mt-0.5" />
              <div className="text-sm">
                <p className="font-medium mb-1">Important Medical Disclaimer</p>
                <p className="text-muted-foreground">
                  This AI analysis provides preliminary suggestions for educational purposes only.
                  It is not a medical diagnosis. Please consult a dermatologist.
                </p>
              </div>
            </div>
          </Card>

          {/* Bottom Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              onClick={() => navigate("/chatbot")}
              className="bg-accent text-white h-12 hover:bg-accent/90"
            >
              <MessageSquare className="mr-2 h-5 w-5" />
              Ask AI Chatbot
            </Button>

            <Button
              onClick={() => navigate("/locator")}
              variant="outline"
              className="h-12"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Find Nearby Doctors
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
