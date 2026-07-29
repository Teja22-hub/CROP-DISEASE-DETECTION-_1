'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Sprout, PhoneCall, ShieldCheck, HeartHandshake, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-agri-600 flex items-center justify-center text-white">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white">{t.appName}</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enterprise AI plant pathology platform delivering real-time leaf disease diagnostics, organic & chemical remediation advice, and agricultural expert consultation.
          </p>
          <div className="flex items-center gap-3 text-xs text-agri-400 font-semibold bg-agri-950/60 border border-agri-500/20 p-2.5 rounded-xl">
            <PhoneCall className="w-4 h-4 text-agri-400 animate-pulse" />
            <div>
              <span className="block text-[10px] text-slate-400">Emergency Crop Helpline</span>
              <span>1800-180-1551 (Kisan Call Center)</span>
            </div>
          </div>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4">Platform Capabilities</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/dashboard/farmer/detect" className="hover:text-agri-400 transition-colors">AI Disease Scanner</Link></li>
            <li><Link href="/dashboard/farmer/library" className="hover:text-agri-400 transition-colors">30+ Crop Disease Database</Link></li>
            <li><Link href="/dashboard/farmer/weather" className="hover:text-agri-400 transition-colors">Monsoon Weather Risk Radar</Link></li>
            <li><Link href="/dashboard/farmer/chat" className="hover:text-agri-400 transition-colors">AgriBot AI Voice Assistant</Link></li>
            <li><Link href="/dashboard/farmer/maps" className="hover:text-agri-400 transition-colors">Nearby Agri Stores & Soil Labs</Link></li>
            <li><Link href="/dashboard/farmer/community" className="hover:text-agri-400 transition-colors">Farmer & Expert Q&A Forum</Link></li>
          </ul>
        </div>

        {/* Supported Crops */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4">Supported Crops</h4>
          <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-400">
            <span>🍅 Tomato</span>
            <span>🥔 Potato</span>
            <span>🌾 Rice</span>
            <span>🌾 Wheat</span>
            <span>☁️ Cotton</span>
            <span>🌽 Corn</span>
            <span>🍎 Apple</span>
            <span>🍌 Banana</span>
            <span>🥭 Mango</span>
            <span>🍇 Grapes</span>
            <span>🌶️ Chili</span>
            <span>☕ Coffee / Tea</span>
          </div>
        </div>

        {/* AI & Research */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">AI Technology & Standards</h4>
          <p className="text-xs text-slate-400">
            Trained on PlantVillage dataset & 100,000+ field-annotated leaf specimens using ResNet-50 Vision Transformers & MobileNet edge runtime.
          </p>
          <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[11px] text-slate-500">
            <span>© 2026 {t.appName}</span>
            <span className="text-agri-400 font-semibold">ISO 27001 & ICAR Aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
