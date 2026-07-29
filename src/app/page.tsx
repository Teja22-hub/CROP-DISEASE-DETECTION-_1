'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { CROPS_DATA, DISEASES_DATA } from '@/lib/mockData';
import {
  Sprout,
  Scan,
  ShieldCheck,
  CloudSun,
  Bot,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Award,
  ChevronDown,
  Activity,
  PhoneCall,
  Search
} from 'lucide-react';

export default function LandingPage() {
  const { t } = useApp();
  const [selectedSample, setSelectedSample] = useState(CROPS_DATA[0]);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const sampleDiseases = DISEASES_DATA.filter((d) => d.cropId === selectedSample.id);

  const faqs = [
    {
      q: 'How accurate is the AI in identifying crop leaf diseases?',
      a: 'Our AI model achieves 98.6% classification accuracy across 42 plant pathology categories. It is trained on over 100,000 high-resolution field photos certified by ICAR and university agronomists.'
    },
    {
      q: 'Can I use CropShield AI offline in rural areas with poor internet?',
      a: 'Yes! CropShield AI includes a Progressive Web App (PWA) offline mode powered by MobileNetV3 edge runtime, allowing you to capture and diagnose leaves offline.'
    },
    {
      q: 'What details are included in the downloadable PDF report?',
      a: 'The report includes the uploaded leaf photo, highlighted infected regions, confidence score, infection severity grade, step-by-step organic remedies, targeted chemical dosages, fertilizer recovery plan, and a shareable QR code for expert verification.'
    },
    {
      q: 'Are organic treatment recommendations provided?',
      a: 'Absolutely. Every diagnosis prioritizes eco-friendly, organic remedies (such as Neem extracts, Trichoderma viride, and bio-composts) before suggesting chemical controls.'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        {/* Animated Glow Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-agri-500/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-emerald-500/10 blur-[90px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-agri-500/10 border border-agri-500/30 text-agri-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-agri-400 animate-spin" />
              <span>Next-Gen Agricultural Computer Vision 4.2</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              {t.hero.title.split('AI')[0]}
              <span className="bg-gradient-to-r from-agri-400 via-emerald-300 to-green-500 bg-clip-text text-transparent">
                AI Diagnostics
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/dashboard/farmer/detect"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-agri-600 via-emerald-600 to-agri-500 hover:from-agri-500 hover:to-emerald-400 text-white font-bold text-sm shadow-xl shadow-agri-600/30 flex items-center justify-center gap-2 group transition-all hover:scale-[1.02]"
              >
                <Scan className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>{t.hero.detectBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="#features"
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <span>{t.hero.learnMoreBtn}</span>
              </a>
            </div>

            {/* Stats Badges */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4">
              <div>
                <span className="text-2xl font-extrabold text-agri-400 block">50,000+</span>
                <span className="text-xs text-slate-400">Farmers Active</span>
              </div>
              <div>
                <span className="text-2xl font-extrabold text-emerald-400 block">98.6%</span>
                <span className="text-xs text-slate-400">AI Accuracy</span>
              </div>
              <div>
                <span className="text-2xl font-extrabold text-green-400 block">16+</span>
                <span className="text-xs text-slate-400">Crops Covered</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visualizer Card */}
          <div className="relative">
            <div className="glass-card rounded-3xl p-6 border border-agri-500/30 shadow-2xl shadow-agri-950/80 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs font-mono text-slate-400 ml-2">CropShield_AI_Scanner.py</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-agri-500/20 text-agri-400 text-[10px] font-bold">
                  LIVE DEMO
                </span>
              </div>

              {/* Interactive Crop Leaf Preview Card */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-800 group">
                <img
                  src={selectedSample.image}
                  alt={selectedSample.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Simulated AI Heatmap Bounding Box Overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="relative w-48 h-32 border-2 border-dashed border-red-500 rounded-xl bg-red-500/20 backdrop-blur-[2px] flex flex-col justify-between p-2 animate-pulse">
                    <span className="text-[10px] font-mono font-bold bg-red-600 text-white px-1.5 py-0.5 rounded w-fit">
                      Infection Box (98.6%)
                    </span>
                    <span className="text-[9px] font-mono text-red-200 text-right">
                      Phytophthora infestans
                    </span>
                  </div>
                </div>
              </div>

              {/* Sample Selector Buttons */}
              <div className="space-y-2">
                <span className="text-xs text-slate-400 font-medium block">Try Sample Leaf Diagnosis:</span>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {CROPS_DATA.slice(0, 4).map((crop) => (
                    <button
                      key={crop.id}
                      onClick={() => setSelectedSample(crop)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                        selectedSample.id === crop.id
                          ? 'bg-agri-500 text-white shadow-md'
                          : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{crop.icon}</span>
                      <span>{crop.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sample Output Card */}
              {sampleDiseases.length > 0 && (
                <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl text-xs space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-200">{sampleDiseases[0].name}</span>
                    <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-[10px] font-bold rounded">
                      Severity: {sampleDiseases[0].severity}
                    </span>
                  </div>
                  <p className="text-slate-400 line-clamp-2 text-[11px]">{sampleDiseases[0].description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-agri-400">Complete Agriculture Suite</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineered for Modern Precision Farming</h2>
          <p className="text-slate-400 text-sm">Everything you need from instantaneous leaf diagnosis to expert treatments and government advisory support.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Scan className="w-6 h-6 text-agri-400" />,
              title: "AI Disease Scanner & Heatmap",
              desc: "Instantaneous classification of 42+ plant pathogens with interactive canvas heatmaps showing precise infection hotspots."
            },
            {
              icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
              title: "Organic & Chemical Remedies",
              desc: "Step-by-step treatment plans prioritizing eco-friendly bio-pesticides (Neem, Trichoderma) alongside targeted chemicals."
            },
            {
              icon: <CloudSun className="w-6 h-6 text-amber-400" />,
              title: "Monsoon Weather Risk Radar",
              desc: "7-day localized weather integration alerting you when humidity and temperatures favor fungal outbreaks."
            },
            {
              icon: <Bot className="w-6 h-6 text-blue-400" />,
              title: "AgriBot AI Voice Assistant",
              desc: "Interactive agricultural chatbot with multi-lingual voice input and text-to-speech output in English, Hindi, and Telugu."
            },
            {
              icon: <MapPin className="w-6 h-6 text-purple-400" />,
              title: "Nearby Agri Centers Map",
              desc: "GPS-driven discovery of soil testing laboratories, certified seed depots, fertilizer outlets, and veterinary clinics."
            },
            {
              icon: <Users className="w-6 h-6 text-pink-400" />,
              title: "Expert Q&A & Community",
              desc: "Direct access to certified ICAR agronomists to review AI predictions and answer custom crop questions."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-agri-500/40 transition-all hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-slate-900/50 rounded-3xl border border-slate-800">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-agri-400">Simple 3-Step Process</span>
          <h2 className="text-3xl font-bold text-white">How CropShield AI Works in the Field</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-agri-500/20 text-agri-400 border border-agri-500/30 mx-auto flex items-center justify-center text-2xl font-extrabold">
              1
            </div>
            <h3 className="text-base font-bold text-white">Snap Leaf Photo</h3>
            <p className="text-xs text-slate-400">Use your smartphone camera or upload from gallery. Works with JPG, PNG, WEBP files up to 20MB.</p>
          </div>

          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center text-2xl font-extrabold">
              2
            </div>
            <h3 className="text-base font-bold text-white">AI Pathogen Analysis</h3>
            <p className="text-xs text-slate-400">Neural network scans leaf lesions, generates confidence score, severity grade, and visual heatmap.</p>
          </div>

          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 mx-auto flex items-center justify-center text-2xl font-extrabold">
              3
            </div>
            <h3 className="text-base font-bold text-white">Apply & Recover</h3>
            <p className="text-xs text-slate-400">Follow customized organic/chemical treatment plans and download shareable PDF diagnostic reports.</p>
          </div>
        </div>
      </section>

      {/* SUPPORTED CROPS CATALOG PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-agri-400">Extensive Plant Pathology</span>
            <h2 className="text-3xl font-extrabold text-white">16+ Supported Crop Varieties</h2>
          </div>
          <Link
            href="/dashboard/farmer/library"
            className="text-xs font-semibold text-agri-400 hover:text-agri-300 flex items-center gap-1"
          >
            Explore Full Disease Library →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CROPS_DATA.map((crop) => (
            <div
              key={crop.id}
              className="glass-card p-3 rounded-2xl border border-slate-800 hover:border-agri-500/40 transition-all text-center group cursor-pointer"
            >
              <div className="text-3xl mb-2 group-hover:scale-125 transition-transform">{crop.icon}</div>
              <h4 className="text-xs font-bold text-white mb-0.5">{crop.name}</h4>
              <span className="text-[10px] text-slate-400 block">{crop.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-agri-400">Got Questions?</span>
          <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl border border-slate-800 overflow-hidden"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left font-semibold text-sm text-slate-200 hover:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-agri-400 transition-transform ${
                    activeFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeFaq === index && (
                <div className="p-4 pt-0 text-xs text-slate-400 leading-relaxed border-t border-slate-800/50 bg-slate-900/40">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-agri-500/30 bg-gradient-to-r from-agri-950 via-slate-900 to-emerald-950 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Protect Your Crops Today?</h2>
            <p className="text-sm text-slate-300">Start diagnosing leaf diseases in seconds with enterprise AI accuracy.</p>
            <Link
              href="/dashboard/farmer/detect"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-agri-500 hover:bg-agri-400 text-white font-bold text-sm shadow-xl shadow-agri-500/30 transition-all hover:scale-105"
            >
              <Scan className="w-5 h-5" />
              <span>Start Free Crop Scan Now</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
