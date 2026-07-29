'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Stethoscope, ShieldCheck, CheckCircle2, Edit3, FileText, Send, MessageSquare, AlertTriangle } from 'lucide-react';

export default function ExpertDashboard() {
  const { user, detectionHistory, verifyDetection } = useApp();

  const [selectedScanId, setSelectedScanId] = useState<string | null>(null);
  const [correctedDisease, setCorrectedDisease] = useState('');
  const [expertNotes, setExpertNotes] = useState('');
  const [activeTab, setActiveTab] = useState<'verification' | 'articles' | 'messages'>('verification');

  const pendingScans = detectionHistory.filter((d) => !d.expertVerified);
  const verifiedScans = detectionHistory.filter((d) => d.expertVerified);

  const handleVerify = (id: string) => {
    verifyDetection(id, correctedDisease || undefined, expertNotes || 'Diagnosis verified by Certified Agronomist.');
    setSelectedScanId(null);
    setCorrectedDisease('');
    setExpertNotes('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-blue-500/30 bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Agriculture Expert Workbench</h1>
              <p className="text-xs text-slate-300">Welcome, {user.name} ({user.location})</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center">
            <span className="text-slate-400 block">Pending AI Reviews</span>
            <span className="text-xl font-extrabold text-amber-400">{pendingScans.length}</span>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center">
            <span className="text-slate-400 block">Cases Endorsed</span>
            <span className="text-xl font-extrabold text-blue-400">{verifiedScans.length}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 gap-4">
        {[
          { key: 'verification', label: 'AI Diagnosis Verification Queue' },
          { key: 'articles', label: 'Publish Farmer Educational Articles' },
          { key: 'messages', label: 'Farmer Consultations & Q&A' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`pb-3 text-xs font-bold transition-all ${
              activeTab === tab.key
                ? 'border-b-2 border-blue-500 text-blue-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: AI Verification Queue */}
      {activeTab === 'verification' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white">Pending Farmer Leaf Scans for Expert Review</h2>

          {pendingScans.length === 0 ? (
            <div className="glass-card p-12 rounded-3xl text-center text-slate-500 text-xs">
              🎉 All pending farmer scans have been verified by expert agronomists!
            </div>
          ) : (
            pendingScans.map((scan) => (
              <div key={scan.id} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <img
                    src={scan.imageUrl}
                    alt={scan.crop}
                    className="w-36 h-36 object-cover rounded-2xl border border-slate-800"
                  />

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">
                        {scan.crop} ({scan.cropScientificName})
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{scan.timestamp}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      AI Model Prediction: <span className="text-agri-400">{scan.disease}</span>
                    </h3>

                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span>AI Confidence: <strong className="text-white">{scan.confidence}%</strong></span>
                      <span>Severity: <strong className="text-red-400">{scan.severity}</strong></span>
                    </div>

                    <p className="text-xs text-slate-300">
                      Symptoms: {scan.symptoms.join(', ')}
                    </p>

                    {/* Verification Form Trigger */}
                    {selectedScanId === scan.id ? (
                      <div className="pt-4 border-t border-slate-800 space-y-3 bg-slate-950/60 p-4 rounded-2xl">
                        <h4 className="text-xs font-bold text-white">Expert Endorsement Form</h4>
                        <div>
                          <label className="text-xs text-slate-400">Corrected Disease Name (Leave empty if AI is accurate):</label>
                          <input
                            type="text"
                            placeholder={scan.disease}
                            value={correctedDisease}
                            onChange={(e) => setCorrectedDisease(e.target.value)}
                            className="w-full mt-1 p-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-slate-400">Custom Expert Remediation & Notes:</label>
                          <textarea
                            rows={3}
                            placeholder="Add specific chemical spray rates or bio-pesticide timing for the farmer..."
                            value={expertNotes}
                            onChange={(e) => setExpertNotes(e.target.value)}
                            className="w-full mt-1 p-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
                          />
                        </div>

                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelectedScanId(null)}
                            className="px-3 py-1.5 text-xs bg-slate-800 text-slate-300 rounded-xl"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleVerify(scan.id)}
                            className="px-4 py-1.5 text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve & Send to Farmer</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2">
                        <button
                          onClick={() => setSelectedScanId(scan.id)}
                          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Review & Verify AI Prediction</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Articles */}
      {activeTab === 'articles' && (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white">Publish New Farmer Guidance Article</h2>
          <div className="space-y-3 max-w-xl">
            <input
              type="text"
              placeholder="Article Title (e.g. Monsoon Management for Tomato Crops)"
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
            />
            <textarea
              rows={5}
              placeholder="Write comprehensive educational content..."
              className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
            />
            <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg">
              Publish Article to Platform
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
