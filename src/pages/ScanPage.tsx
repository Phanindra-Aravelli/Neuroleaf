import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Upload, Image, X, Loader2, Leaf, Zap, VideoOff, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

const ScanPage = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const navigate = useNavigate();

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setAnalysisError(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch {
      setCameraError("Camera access denied or not available. Please allow camera permissions or use the upload option.");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraActive(false);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    setImagePreview(dataUrl);
    setAnalysisError(null);
    stopCamera();
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const analyzeImage = async () => {
    if (!imagePreview) return;
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-leaf", {
        body: { imageBase64: imagePreview },
      });

      if (error) {
        throw new Error(error.message || "Analysis failed");
      }

      if (data.error) {
        // AI said it's not a leaf or other error
        setAnalysisError(data.error);
        setIsAnalyzing(false);
        return;
      }

      if (data.isLeaf === false) {
        setAnalysisError(data.error || "This image does not appear to be a leaf or crop. Please upload a clear photo of a plant leaf.");
        setIsAnalyzing(false);
        return;
      }

      // Valid leaf analysis - navigate to results
      navigate("/results", { state: { result: data, image: imagePreview } });
    } catch (err: any) {
      console.error("Analysis error:", err);
      toast.error(err.message || "Failed to analyze image. Please try again.");
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <canvas ref={canvasRef} className="hidden" />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent border border-border mb-4">
              <Leaf className="w-4 h-4 text-accent-foreground" />
              <span className="text-sm font-medium text-accent-foreground">AI Disease Detection</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              Scan Your Leaf
            </h1>
            <p className="text-muted-foreground">
              Upload a leaf image or use your camera to scan instantly.
            </p>
          </motion.div>

          {/* Live Camera View */}
          {cameraActive && !imagePreview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4 mb-6"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card bg-foreground">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full max-h-[400px] object-cover"
                />
                <div className="absolute inset-0 pointer-events-none border-2 border-primary/40 rounded-2xl">
                  <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-primary rounded-tl-lg" />
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary rounded-tr-lg" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-primary rounded-bl-lg" />
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-primary rounded-br-lg" />
                </div>
                <button
                  onClick={stopCamera}
                  className="absolute top-3 right-3 p-2 rounded-full bg-foreground/50 text-primary-foreground hover:bg-foreground/70 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Position the leaf within the frame, then capture.
              </p>
              <button
                onClick={capturePhoto}
                className="w-full py-4 rounded-xl bg-gradient-hero text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                Capture Photo
              </button>
            </motion.div>
          )}

          {/* Upload / Camera selection */}
          {!imagePreview && !cameraActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${
                  dragOver ? "border-primary bg-accent" : "border-border bg-card"
                }`}
              >
                <Image className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-foreground font-medium mb-1">Drag & drop a leaf image here</p>
                <p className="text-sm text-muted-foreground mb-6">Supports JPG, PNG, WebP</p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-hero text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Image
                  </button>
                  <button
                    onClick={startCamera}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border text-foreground font-semibold hover:bg-muted transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                    Open Camera
                  </button>
                </div>

                {cameraError && (
                  <div className="mt-4 flex items-center gap-2 justify-center text-sm text-destructive">
                    <VideoOff className="w-4 h-4" />
                    {cameraError}
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); e.target.value = ""; }}
              />
            </motion.div>
          )}

          {/* Image Preview */}
          {imagePreview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card bg-card">
                <img
                  src={imagePreview}
                  alt="Leaf preview"
                  className="w-full max-h-[400px] object-contain bg-muted"
                />
                {!isAnalyzing && (
                  <button
                    onClick={() => { setImagePreview(null); setAnalysisError(null); }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-foreground/50 text-primary-foreground hover:bg-foreground/70 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Error message for non-leaf images */}
              {analysisError && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20"
                >
                  <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-destructive">{analysisError}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Try uploading a clear photo of a plant leaf or crop for accurate detection.
                    </p>
                  </div>
                </motion.div>
              )}

              <button
                onClick={analyzeImage}
                disabled={isAnalyzing}
                className="w-full py-4 rounded-xl bg-gradient-hero text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    {analysisError ? "Try Again" : "Analyze Leaf"}
                  </>
                )}
              </button>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ScanPage;
