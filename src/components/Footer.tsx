import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t border-border py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-heading text-lg font-bold text-foreground">
            Neuro<span className="text-primary">Leaf</span>
          </span>
        </Link>
        <p className="text-sm text-muted-foreground text-center">
          Adaptive System for Leaf & Crop Disease Detection Using Machine Learning
        </p>
        <p className="text-xs text-muted-foreground">
          © 2026 NeuroLeaf. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
