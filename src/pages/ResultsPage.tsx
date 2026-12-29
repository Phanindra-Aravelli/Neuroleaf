import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle, Bug, Pill, Leaf, Shield, FlaskConical,
  Sprout, ArrowLeft, Camera, ChevronDown
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DiseaseResult, getSeverityColor } from "@/lib/disease-data";
import { useState } from "react";

const Section = ({
  icon: Icon,
  title,
  items,
  colorClass = "bg-accent text-accent-foreground",
}: {
  icon: React.ElementType;
  title: string;
  items: string[];
  colorClass?: string;
}) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors text-left"
      >
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="font-heading font-semibold text-foreground flex-1">{title}</h3>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-4 pb-4">
          <ul className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, image } = (location.state as { result: DiseaseResult; image: string }) || {};

  if (!result) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16 container mx-auto px-4 text-center">
          <p className="text-muted-foreground mb-4">No scan results found.</p>
          <Link to="/scan" className="text-primary font-medium hover:underline">
            Go to Scan Page
          </Link>
        </div>
      </div>
    );
  }

  const severityLabel = result.severity === "high" ? "High Severity" : result.severity === "medium" ? "Medium Severity" : "Low Severity";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Back button */}
          <button
            onClick={() => navigate("/scan")}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Scan Another Leaf
          </button>

          {/* Header card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-card shadow-card overflow-hidden mb-6"
          >
            {image && (
              <div className="h-48 bg-muted overflow-hidden">
                <img src={image} alt="Scanned leaf" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                  {result.cropName}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  result.severity === "high"
                    ? "bg-destructive/10 text-destructive"
                    : result.severity === "medium"
                    ? "bg-warning/10 text-warning"
                    : "bg-success/10 text-success"
                }`}>
                  {severityLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {result.confidence}% Confidence
                </span>
              </div>
              <h1 className="text-2xl font-heading font-bold text-foreground mb-1">
                {result.diseaseName}
              </h1>
              <p className="text-sm text-muted-foreground">
                Detected on {result.cropName} leaf using CNN-based deep learning model.
              </p>
            </div>
          </motion.div>

          {/* Detail sections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <Section icon={AlertTriangle} title="Symptoms" items={result.symptoms} colorClass="bg-warning/10 text-warning" />
            <Section icon={Bug} title="Side Effects on Crop" items={result.sideEffects} colorClass="bg-destructive/10 text-destructive" />
            <Section icon={FlaskConical} title="Causes" items={result.causes} />
            <Section icon={Pill} title="Recommended Cure" items={result.cureMethods} colorClass="bg-primary/10 text-primary" />
            <Section icon={Leaf} title="Organic Treatments" items={result.organicTreatments} colorClass="bg-success/10 text-success" />
            <Section icon={FlaskConical} title="Chemical Treatments" items={result.chemicalTreatments} colorClass="bg-secondary/10 text-secondary" />
            <Section icon={Sprout} title="Fertilizer Recommendations" items={result.fertilizers} />
            <Section icon={Bug} title="Pesticide Recommendations" items={result.pesticides} colorClass="bg-earth/10 text-earth" />
            <Section icon={Shield} title="Prevention Tips" items={result.preventionTips} colorClass="bg-primary/10 text-primary" />
          </motion.div>

          {/* Scan again */}
          <div className="mt-8 text-center">
            <Link
              to="/scan"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-hero text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              <Camera className="w-5 h-5" />
              Scan Another Leaf
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ResultsPage;
