import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, Trash2, Image as ImageIcon, FileText } from "lucide-react";

type HistoryItem = {
  id: string;
  date: Date;
  type: "image" | "symptoms";
  disease: string;
  confidence: number;
  severity: "Mild" | "Moderate" | "Severe";
  thumbnail?: string;
};

// Mock data - replace with actual backend data
const mockHistory: HistoryItem[] = [
  {
    id: "1",
    date: new Date(2024, 0, 15),
    type: "image",
    disease: "Acne Vulgaris",
    confidence: 0.87,
    severity: "Moderate",
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23E6E6FA' width='100' height='100'/%3E%3C/svg%3E",
  },
  {
    id: "2",
    date: new Date(2024, 0, 10),
    type: "symptoms",
    disease: "Contact Dermatitis",
    confidence: 0.78,
    severity: "Mild",
  },
  {
    id: "3",
    date: new Date(2024, 0, 5),
    type: "image",
    disease: "Eczema",
    confidence: 0.92,
    severity: "Moderate",
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%237AD3D1' width='100' height='100'/%3E%3C/svg%3E",
  },
];

export default function UserHistory() {
  const [history, setHistory] = useState<HistoryItem[]>(mockHistory);

  const handleDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExport = () => {
    // TODO: Implement PDF export
    alert("Export functionality will generate a PDF report for your doctor");
  };

  const severityColor = (severity: string) => {
    return {
      Mild: "bg-success/10 text-success border-success/20",
      Moderate: "bg-warning/10 text-warning border-warning/20",
      Severe: "bg-destructive/10 text-destructive border-destructive/20",
    }[severity];
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your History</h1>
            <p className="text-muted-foreground text-lg">
              Review your previous skin health assessments
            </p>
          </div>
          <Button
            onClick={handleExport}
            variant="outline"
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>

        {history.length === 0 ? (
          <Card className="p-12 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No history yet</h3>
            <p className="text-muted-foreground mb-6">
              Your analysis history will appear here once you start using SkinSight
            </p>
            <Button asChild className="bg-accent hover:bg-accent/90 text-white">
              <a href="/upload">Start Your First Analysis</a>
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  {/* Thumbnail or Icon */}
                  <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt="Analysis thumbnail"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FileText className="h-8 w-8 text-muted-foreground" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{item.disease}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <Calendar className="h-4 w-4" />
                          <span>{item.date.toLocaleDateString()}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            {item.type === "image" ? (
                              <ImageIcon className="h-4 w-4" />
                            ) : (
                              <FileText className="h-4 w-4" />
                            )}
                            <span className="capitalize">{item.type} Analysis</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={severityColor(item.severity)}>
                            {item.severity}
                          </Badge>
                          <Badge variant="secondary">
                            {Math.round(item.confidence * 100)}% Confidence
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
