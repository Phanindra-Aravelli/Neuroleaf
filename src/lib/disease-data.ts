export interface DiseaseResult {
  isLeaf: boolean;
  cropName: string;
  diseaseName: string;
  confidence: number;
  symptoms: string[];
  sideEffects: string[];
  causes: string[];
  cureMethods: string[];
  organicTreatments: string[];
  chemicalTreatments: string[];
  fertilizers: string[];
  pesticides: string[];
  preventionTips: string[];
  severity: "low" | "medium" | "high";
  error?: string;
}

export function getSeverityColor(severity: string) {
  switch (severity) {
    case "low": return "text-success";
    case "medium": return "text-warning";
    case "high": return "text-destructive";
    default: return "text-muted-foreground";
  }
}
