import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Upload, Leaf, ShieldCheck, Zap, BarChart3, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  {
    icon: Camera,
    title: "Camera Scanning",
    description: "Capture leaf images directly using your device camera for instant analysis.",
  },
  {
    icon: Upload,
    title: "Image Upload",
    description: "Upload leaf photos from your gallery for quick disease detection.",
  },
  {
    icon: Zap,
    title: "Instant Detection",
    description: "Get disease identification results in seconds powered by deep learning.",
  },
  {
    icon: ShieldCheck,
    title: "Treatment Plans",
    description: "Receive organic and chemical treatment recommendations with dosage info.",
  },
  {
    icon: BarChart3,
    title: "High Accuracy",
    description: "Trained on 50,000+ images with 95%+ accuracy across multiple crops.",
  },
  {
    icon: Leaf,
    title: "Multi-Crop Support",
    description: "Supports tomato, rice, potato, corn, wheat, and many more crops.",
  },
];

const steps = [
  { step: "01", title: "Capture or Upload", description: "Take a photo of the affected leaf or upload from gallery." },
  { step: "02", title: "AI Analysis", description: "Our CNN model processes the image and identifies the disease." },
  { step: "03", title: "Get Results", description: "View disease details, symptoms, causes, and treatment recommendations." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 mb-6">
              <Leaf className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">ML-Powered Agriculture</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-primary-foreground leading-tight mb-6">
              Detect Crop Diseases{" "}
              <span className="text-secondary">Instantly</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl">
              NeuroLeaf uses advanced deep learning to analyze leaf images, identify diseases, and provide actionable treatment recommendations — helping farmers protect their yield.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/scan"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-hero text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity shadow-glow"
              >
                <Camera className="w-5 h-5" />
                Scan a Leaf Now
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground font-semibold text-base hover:bg-primary-foreground/20 transition-colors"
              >
                Learn How It Works
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              Core Features
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Everything you need to detect and manage crop diseases effectively.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-soft transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground">Three simple steps to diagnose your crop.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl font-heading font-bold text-primary-foreground">{s.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2 text-lg">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto p-10 rounded-3xl bg-gradient-hero shadow-glow"
          >
            <h2 className="text-3xl font-heading font-bold text-primary-foreground mb-4">
              Ready to Protect Your Crops?
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Start scanning your leaves today and get instant disease diagnosis with treatment recommendations.
            </p>
            <Link
              to="/scan"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-foreground text-primary font-semibold text-base hover:opacity-90 transition-opacity"
            >
              <Camera className="w-5 h-5" />
              Start Scanning
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
