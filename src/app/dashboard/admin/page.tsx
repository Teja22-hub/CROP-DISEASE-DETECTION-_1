'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AI_MODELS_INFO, CROPS_DATA } from '@/lib/mockData';
import { Shield, Users, Cpu, FileSpreadsheet, Activity, CheckCircle2, Lock, Sliders, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useApp();

  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'models' | 'logs'>('analytics');

  const mockUsers = [
    { id: 'u1', name: 'Ramesh Patel', email: 'farmer.rajesh@crophealth.agri', role: 'FARMER', status: 'ACTIVE', scans: 24, date: '2026-06-12' },
    { id: 'u2', name: 'Dr. Suresh Kumar', email: 'suresh@icar.org.in', role: 'EXPERT', status: 'VERIFIED', scans: 142, date: '2026-04-05' },
    { id: 'u3', name: 'Sunita Devi', email: 'sunita.farmer@gmail.com', role: 'FARMER', status: 'ACTIVE', scans: 8, date: '2026-07-01' },
    { id: 'u4', name: 'Dr. Meena Reddy', email: 'meena@agri.univ.edu', role: 'EXPERT', status: 'VERIFIED', scans: 89, date: '2026-05-18' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-600 flex items-center justify-center text-white">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Platform Administrator Control Center</h1>
              <p className="text-xs text-slate-300">System Director: {user.name}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center">
            <span className="text-slate-400 block">System Uptime</span>
            <span className="text-xl font-extrabold text-emerald-400">99.98%</span>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center">
            <span className="text-slate-400 block">AI Accuracy</span>
            <span className="text-xl font-extrabold text-purple-400">98.6%</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-800 gap-4">
        {[
          { key: 'analytics', label: 'Platform Analytics & Growth' },
          { key: 'users', label: 'User & Expert Management' },
          { key: 'models', label: 'AI Neural Models & Latency' },
          { key: 'logs', label: 'Audit Logs & System Security' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`pb-3 text-xs font-bold transition-all ${
              activeTab === tab.key
                ? 'border-b-2 border-purple-500 text-purple-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Total Registered Farmers</span>
              <span className="text-2xl font-extrabold text-white block">52,480</span>
              <span className="text-[10px] text-agri-400 font-bold">+12% this month</span>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Certified Agronomists</span>
              <span className="text-2xl font-extrabold text-blue-400 block">340</span>
              <span className="text-[10px] text-blue-300 font-bold">100% ICAR verified</span>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Monthly Leaf Diagnoses</span>
              <span className="text-2xl font-extrabold text-purple-400 block">184,200</span>
              <span className="text-[10px] text-purple-300 font-bold">Avg 180ms per scan</span>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">PWA Offline Downloads</span>
              <span className="text-2xl font-extrabold text-emerald-400 block">18,920</span>
              <span className="text-[10px] text-emerald-300 font-bold">Edge MobileNet v3</span>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white">Registered Users & Role Controls</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Scans Run</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {mockUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-900/40">
                    <td className="py-3 px-4 font-bold text-white">{u.name}</td>
                    <td className="py-3 px-4 text-slate-300 font-mono">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-emerald-400 font-semibold">{u.status}</td>
                    <td className="py-3 px-4 text-white font-bold">{u.scans}</td>
                    <td className="py-3 px-4">
                      <button className="text-agri-400 hover:underline font-semibold">Edit Permissions</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Models Tab */}
      {activeTab === 'models' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white">Neural Network AI Model Registry</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AI_MODELS_INFO.map((model) => (
              <div key={model.id} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">{model.version}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    {model.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{model.name}</h3>
                <p className="text-xs text-slate-400 font-mono">Framework: {model.framework}</p>

                <div className="pt-2 border-t border-slate-800 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-slate-400 block">Accuracy</span>
                    <span className="font-bold text-agri-400">{model.accuracy}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Classes</span>
                    <span className="font-bold text-white">{model.classesSupported}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Inference Latency</span>
                    <span className="font-bold text-cyan-400">{model.latency}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
