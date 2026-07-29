'use client';

import React, { useState, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { CROPS_DATA } from '@/lib/mockData';
import { runAIDetection, AIAnalysisResult } from '@/lib/aiEngine';
import {
  Scan,
  Upload,
  Camera,
  Sparkles,
  Volume2,
  VolumeX,
  FileText,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Eye,
  ShieldCheck,
  Leaf,
  Droplet
} from 'lucide-react';

export default function DetectDiseasePage() {
  const { addDetection, t, language } = useApp();

  const [selectedCropId, setSelectedCropId] = useState('tomato');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sample leaf presets for instant demo testing
  const sampleLeaves = [
    { cropId: 'tomato', name: 'Tomato Leaf (Late Blight)', url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80' },
    { cropId: 'potato', name: 'Potato Leaf (Early Blight)', url: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80' },
    { cropId: 'rice', name: 'Rice Leaf (Rice Blast)', url: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80' },
    { cropId: 'corn', name: 'Corn Leaf (Common Rust)', url: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80' },
    { cropId: 'apple', name: 'Apple Leaf (Apple Scab)', url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        alert('File size exceeds maximum 20MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectSample = (sample: { cropId: string; url: string }) => {
    setSelectedCropId(sample.cropId);
    setImagePreview(sample.url);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!imagePreview) return;
    setIsAnalyzing(true);
    const res = await runAIDetection(selectedCropId, imagePreview);
    setResult(res);
    addDetection(res);
    setIsAnalyzing(false);
  };

  // Speech Synthesizer Voice Output
  const speakDiagnosis = () => {
    if (!result) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = `Diagnostic result: ${result.crop} affected by ${result.disease}. Severity is ${result.severity}. Organic treatment recommended: ${result.organicTreatment[0] || 'Apply bio-fungicide'}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Draw Heatmap bounding overlay on Canvas
  const drawHeatmap = (imgUrl: string, regions: AIAnalysisResult['infectedRegions']) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imgUrl;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      if (showHeatmap && regions.length > 0) {
        regions.forEach((r) => {
          const rx = (r.x / 100) * canvas.width;
          const ry = (r.y / 100) * canvas.height;
          const rw = (r.width / 100) * canvas.width;
          const rh = (r.height / 100) * canvas.height;

          // Glowing red/amber radial gradient mask
          const gradient = ctx.createRadialGradient(
            rx + rw / 2,
            ry + rh / 2,
            5,
            rx + rw / 2,
            ry + rh / 2,
            rw / 1.2
          );
          gradient.addColorStop(0, 'rgba(239, 68, 68, 0.85)');
          gradient.addColorStop(0.6, 'rgba(245, 158, 11, 0.5)');
          gradient.addColorStop(1, 'rgba(239, 68, 68, 0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.ellipse(rx + rw / 2, ry + rh / 2, rw / 1.5, rh / 1.5, 0, 0, 2 * Math.PI);
          ctx.fill();

          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 6]);
          ctx.strokeRect(rx, ry, rw, rh);
        });
      }
    };
  };

  React.useEffect(() => {
    if (result && imagePreview) {
      drawHeatmap(imagePreview, result.infectedRegions);
    }
  }, [result, showHeatmap, imagePreview]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agri-500/10 border border-agri-500/30 text-agri-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Real-Time Pathogen Computer Vision</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">{t.detectPage.title}</h1>
        <p className="text-xs text-slate-400">{t.detectPage.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Crop Selector & Upload Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-5">
            {/* Step 1: Target Crop Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                1. Select Target Crop
              </label>
              <select
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full py-2.5 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white font-medium focus:outline-none focus:border-agri-500"
              >
                {CROPS_DATA.map((crop) => (
                  <option key={crop.id} value={crop.id}>
                    {crop.icon} {crop.name} ({crop.scientificName})
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Upload or Camera Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
                2. Leaf Image Input (Max 20MB)
              </label>

              {imagePreview ? (
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-800 group">
                  <img
                    src={imagePreview}
                    alt="Upload Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/70 text-white hover:bg-red-600 transition-colors text-xs font-bold"
                  >
                    Change Image
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-800 hover:border-agri-500/50 rounded-2xl p-6 text-center space-y-3 transition-colors bg-slate-900/50">
                  <Upload className="w-8 h-8 text-agri-400 mx-auto" />
                  <p className="text-xs text-slate-300">{t.detectPage.dragDropText}</p>
                  <div className="flex justify-center gap-3 pt-2">
                    <label className="px-4 py-2 rounded-xl bg-agri-500 hover:bg-agri-400 text-white font-bold text-xs cursor-pointer shadow-md transition-all">
                      <span>{t.detectPage.browseText}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <button
                      onClick={() => {
                        // Camera simulation
                        setImagePreview('https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80');
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1.5"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>{t.detectPage.cameraText}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Sample Selector */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <span className="text-[11px] text-slate-400 font-semibold block">
                Or click sample test leaf:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sampleLeaves.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectSample(sample)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-agri-500 text-[11px] text-slate-300 hover:text-white transition-all"
                  >
                    {sample.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={!imagePreview || isAnalyzing}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-agri-600 via-emerald-600 to-agri-500 hover:from-agri-500 hover:to-emerald-400 disabled:opacity-50 text-white font-bold text-xs shadow-xl shadow-agri-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>{t.detectPage.analyzingText}</span>
                </>
              ) : (
                <>
                  <Scan className="w-4 h-4" />
                  <span>Execute Neural Network Diagnosis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: AI Results & Visualizer Panel */}
        <div className="lg:col-span-7">
          {result ? (
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-agri-500/30 space-y-6">
              {/* Header Badges & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs text-agri-400 font-bold uppercase tracking-wider block">
                    {result.crop} ({result.cropScientificName})
                  </span>
                  <h2 className="text-2xl font-extrabold text-white">{result.disease}</h2>
                  <span className="text-xs text-slate-400 font-mono">{result.diseaseScientificName}</span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Voice Reader Button */}
                  <button
                    onClick={isSpeaking ? stopSpeech : speakDiagnosis}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isSpeaking
                        ? 'bg-amber-500 text-white animate-pulse'
                        : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-agri-400" />}
                    <span>{isSpeaking ? t.detectPage.stopSpeech : t.detectPage.speakDiagnosis}</span>
                  </button>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      result.severity === 'Healthy'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : result.severity === 'High' || result.severity === 'Critical'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}
                  >
                    Severity: {result.severity}
                  </span>
                </div>
              </div>

              {/* Interactive Canvas Heatmap Overlay */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">Pathogen Region Overlay Visualizer</span>
                  <button
                    onClick={() => setShowHeatmap(!showHeatmap)}
                    className="text-agri-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{showHeatmap ? 'Hide Heatmap' : 'Show Heatmap'}</span>
                  </button>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex justify-center">
                  <canvas ref={canvasRef} className="max-w-full h-auto max-h-72 object-contain" />
                </div>
              </div>

              {/* Confidence Metric */}
              <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">{t.detectPage.confidence}</span>
                  <span className="text-2xl font-extrabold text-agri-400">{result.confidence}%</span>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <span className="block font-semibold text-slate-200">Recovery Timeline</span>
                  <span className="text-emerald-400 font-bold">{result.recoveryTime}</span>
                </div>
              </div>

              {/* Symptoms & Causes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Key Symptoms</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {result.symptoms.map((s, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-amber-400">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Droplet className="w-3.5 h-3.5 text-blue-400" />
                    <span>Environmental Drivers</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {result.causes.map((c, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-blue-400">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Organic & Chemical Treatments */}
              <div className="space-y-4 pt-2">
                <div className="bg-agri-950/40 border border-agri-500/30 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-agri-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Leaf className="w-3.5 h-3.5 text-agri-400" />
                    <span>{t.detectPage.organicTreatment}</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {result.organicTreatment.map((ot, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-agri-400 mt-0.5 shrink-0" />
                        <span>{ot}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                    <span>{t.detectPage.chemicalTreatment}</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {result.chemicalTreatment.map((ct, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-purple-400 font-bold">•</span>
                        <span>{ct}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-12 rounded-3xl border border-slate-800 text-center space-y-4">
              <Scan className="w-16 h-16 text-slate-700 mx-auto" />
              <h3 className="text-lg font-bold text-slate-300">Awaiting Crop Leaf Image</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Select target crop on the left, upload leaf image or pick sample, and click Execute Neural Network Diagnosis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
