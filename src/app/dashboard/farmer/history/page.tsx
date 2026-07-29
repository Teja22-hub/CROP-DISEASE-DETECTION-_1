'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { History, Search, Download, CheckCircle2, ShieldCheck, Filter } from 'lucide-react';

export default function HistoryPage() {
  const { detectionHistory } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('ALL');

  const filteredHistory = detectionHistory.filter((item) => {
    const matchesSearch =
      item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.disease.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity =
      filterSeverity === 'ALL' ? true : item.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-agri-400" />
            <span>Crop Scan Diagnostic History</span>
          </h1>
          <p className="text-xs text-slate-400">View and export all past neural network leaf classifications</p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search crop or disease..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-agri-500"
            />
          </div>

          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="py-1.5 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-agri-500"
          >
            <option value="ALL">All Severities</option>
            <option value="High">High Severity</option>
            <option value="Medium">Medium Severity</option>
            <option value="Low">Low Severity</option>
            <option value="Healthy">Healthy</option>
          </select>
        </div>
      </div>

      {/* History Grid / List */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="glass-card p-12 rounded-3xl text-center text-slate-500 text-xs">
            No diagnostic scans matched your search criteria.
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.imageUrl}
                  alt={item.crop}
                  className="w-20 h-20 object-cover rounded-xl border border-slate-800"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white">{item.crop}</span>
                    <span className="px-2 py-0.5 rounded bg-agri-500/20 text-agri-300 text-xs font-bold">
                      {item.disease}
                    </span>
                    {item.expertVerified && (
                      <span className="flex items-center gap-1 text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-bold">
                        <ShieldCheck className="w-3 h-3" /> Expert Verified
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 font-mono block">{item.diseaseScientificName}</span>
                  <span className="text-[11px] text-slate-500 block">Scanned: {item.timestamp}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Confidence</span>
                  <span className="text-sm font-extrabold text-agri-400">{item.confidence}%</span>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    item.severity === 'Healthy'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : item.severity === 'High' || item.severity === 'Critical'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {item.severity}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
