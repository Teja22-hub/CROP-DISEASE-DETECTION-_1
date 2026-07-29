'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  Scan,
  History,
  BookOpen,
  CloudSun,
  Bot,
  MapPin,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function FarmerDashboard() {
  const { user, detectionHistory, t } = useApp();

  const totalScans = detectionHistory.length;
  const healthyScans = detectionHistory.filter((d) => d.isHealthy).length;
  const highSeverityScans = detectionHistory.filter((d) => d.severity === 'High' || d.severity === 'Critical').length;
  const recentScan = detectionHistory[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-agri-500/30 bg-gradient-to-r from-agri-950 via-slate-900 to-emerald-950 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{user.avatar}</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Welcome back, {user.name}!
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Location: <span className="text-agri-400 font-medium">{user.location}</span> | Active Platform Status: <span className="text-emerald-400 font-bold">Protected</span>
            </p>
          </div>

          <Link
            href="/dashboard/farmer/detect"
            className="px-6 py-3.5 rounded-xl bg-agri-500 hover:bg-agri-400 text-white font-bold text-xs shadow-lg shadow-agri-500/30 flex items-center justify-center gap-2 transition-all hover:scale-105"
          >
            <Scan className="w-4 h-4" />
            <span>Scan Crop Leaf Now</span>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Total Scans Executed</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{totalScans}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-agri-500/20 text-agri-400 flex items-center justify-center">
            <Scan className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Healthy Crop Scans</span>
            <span className="text-2xl font-extrabold text-emerald-400 mt-1 block">
              {totalScans > 0 ? Math.round((healthyScans / totalScans) * 100) : 100}%
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">High Severity Alerts</span>
            <span className="text-2xl font-extrabold text-red-400 mt-1 block">{highSeverityScans}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium block">AI Model Accuracy</span>
            <span className="text-2xl font-extrabold text-agri-400 mt-1 block">98.6%</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Quick Access Modules Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">Farmer Quick Hub</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: '/dashboard/farmer/detect', title: 'AI Leaf Scanner', desc: 'Instant disease diagnosis', icon: <Scan className="w-6 h-6 text-agri-400" /> },
            { href: '/dashboard/farmer/history', title: 'Scan History', desc: 'View past reports', icon: <History className="w-6 h-6 text-emerald-400" /> },
            { href: '/dashboard/farmer/library', title: 'Disease Library', desc: '30+ crop pathogens', icon: <BookOpen className="w-6 h-6 text-blue-400" /> },
            { href: '/dashboard/farmer/weather', title: 'Weather Risk', desc: 'Fungal risk alerts', icon: <CloudSun className="w-6 h-6 text-amber-400" /> },
            { href: '/dashboard/farmer/chat', title: 'AgriBot Assistant', desc: 'Voice Q&A support', icon: <Bot className="w-6 h-6 text-purple-400" /> },
            { href: '/dashboard/farmer/maps', title: 'Agri Maps', desc: 'Nearby stores & labs', icon: <MapPin className="w-6 h-6 text-pink-400" /> },
            { href: '/dashboard/farmer/community', title: 'Farmer Forum', desc: 'Ask agronomist experts', icon: <Users className="w-6 h-6 text-cyan-400" /> },
            { href: '/dashboard/farmer/reports', title: 'PDF Reports', desc: 'Download diagnostic files', icon: <FileText className="w-6 h-6 text-green-400" /> },
          ].map((mod, idx) => (
            <Link
              key={idx}
              href={mod.href}
              className="glass-card p-4 rounded-2xl border border-slate-800 hover:border-agri-500/40 transition-all hover:-translate-y-1 space-y-2 group"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                {mod.icon}
              </div>
              <h3 className="text-xs font-bold text-white">{mod.title}</h3>
              <p className="text-[11px] text-slate-400">{mod.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Scan Detail */}
      {recentScan && (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-agri-400" />
              <span>Most Recent AI Scan</span>
            </h3>
            <span className="text-xs text-slate-400">{recentScan.timestamp}</span>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-center">
            <img
              src={recentScan.imageUrl}
              alt={recentScan.crop}
              className="w-32 h-32 object-cover rounded-2xl border border-slate-700 shadow-md"
            />

            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-white">{recentScan.crop}</span>
                <span className="px-2 py-0.5 rounded bg-agri-500/20 text-agri-300 text-xs font-bold">
                  {recentScan.disease}
                </span>
                <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold">
                  Severity: {recentScan.severity}
                </span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">
                Symptoms: {recentScan.symptoms.join(', ')}
              </p>
              <div className="pt-2 flex items-center gap-4 text-xs">
                <span className="text-agri-400 font-semibold">Confidence: {recentScan.confidence}%</span>
                <Link
                  href="/dashboard/farmer/history"
                  className="text-slate-400 hover:text-white font-medium underline"
                >
                  View Full Report & Treatments →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
