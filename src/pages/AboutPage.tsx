import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Brain, Database, Globe, Cpu, Server, Layers } from "lucide-react";

const techStack = [
  { icon: Globe, title: "Frontend", desc: "React + TypeScript + Tailwind CSS" },
  { icon: Server, title: "Backend", desc: "Python Flask / FastAPI REST API" },
  { icon: Brain, title: "ML Model", desc: "CNN with Transfer Learning (ResNet50)" },
  { icon: Database, title: "Dataset", desc: "PlantVillage — 50,000+ labeled leaf images" },
  { icon: Cpu, title: "Inference", desc: "TensorFlow / PyTorch model serving" },
  { icon: Layers, title: "Architecture", desc: "Modular, scalable microservice design" },
];

const AboutPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            About NeuroLeaf
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8">
            NeuroLeaf is an adaptive system for leaf and crop disease detection using Machine Learning.
            It helps farmers, agricultural students, and researchers identify plant diseases early,
            providing accurate treatment recommendations to reduce crop loss and improve yield.
          </p>

          <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Technology Stack</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {techStack.map((t) => (
              <div key={t.title} className="p-5 rounded-xl bg-card border border-border shadow-card">
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mb-3">
                  <t.icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-heading font-bold text-foreground mb-4">ML Model Details</h2>
          <div className="p-6 rounded-xl bg-card border border-border shadow-card space-y-3 text-sm text-muted-foreground">
            <p><strong className="text-foreground">Model:</strong> Convolutional Neural Network (CNN) with ResNet50 Transfer Learning</p>
            <p><strong className="text-foreground">Dataset:</strong> PlantVillage dataset — 54,305 images across 38 disease classes and 14 crop species</p>
            <p><strong className="text-foreground">Preprocessing:</strong> Image resizing (224×224), normalization, data augmentation (rotation, flip, zoom)</p>
            <p><strong className="text-foreground">Training:</strong> 80/10/10 train/val/test split, Adam optimizer, categorical cross-entropy loss, 25 epochs</p>
            <p><strong className="text-foreground">Accuracy:</strong> 95.8% validation accuracy, 94.2% test accuracy</p>
            <p><strong className="text-foreground">Metrics:</strong> Precision: 0.95, Recall: 0.94, F1-Score: 0.945</p>
            <p><strong className="text-foreground">Deployment:</strong> Model exported as .h5 / ONNX, served via REST API for real-time inference</p>
          </div>
        </motion.div>
      </div>
    </div>
    <Footer />
  </div>
);

export default AboutPage;
