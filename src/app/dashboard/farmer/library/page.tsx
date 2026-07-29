'use client';

import React, { useState } from 'react';
import { DISEASES_DATA, CROPS_DATA, DiseaseInfo } from '@/lib/mockData';
import { BookOpen, Search, Filter, Leaf, ShieldCheck, HelpCircle, X, CheckCircle2 } from 'lucide-react';

export default function DiseaseLibraryPage() {
  const [selectedCropFilter, setSelectedCropFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeModalDisease, setActiveModalDisease] = useState<DiseaseInfo | null>(null);

  const filteredDiseases = DISEASES_DATA.filter((d) => {
    const matchesCrop = selectedCropFilter === 'ALL' ? true : d.cropId === selectedCropFilter;
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.cropName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCrop && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-agri-400" />
            <span>Comprehensive Plant Disease Library</span>
          </h1>
          <p className="text-xs text-slate-400">Searchable repository of crop pathogens, symptoms, and ICAR treatment plans</p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search disease or pathogen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-agri-500"
            />
          </div>

          <select
            value={selectedCropFilter}
            onChange={(e) => setSelectedCropFilter(e.target.value)}
            className="py-1.5 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-agri-500"
          >
            <option value="ALL">All Crops (16+)</option>
            {CROPS_DATA.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Disease Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDiseases.map((d) => (
          <div
            key={d.id}
            onClick={() => setActiveModalDisease(d)}
            className="glass-card rounded-2xl border border-slate-800 hover:border-agri-500/40 transition-all overflow-hidden cursor-pointer group flex flex-col justify-between"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={d.image}
                alt={d.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-2 left-2 px-2.5 py-1 bg-black/70 backdrop-blur-md rounded-lg text-xs font-bold text-white">
                {d.cropName}
              </span>
              <span
                className={`absolute top-2 right-2 px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  d.severity === 'Critical' || d.severity === 'High'
                    ? 'bg-red-500 text-white'
                    : 'bg-amber-500 text-white'
                }`}
              >
                Severity: {d.severity}
              </span>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-agri-400 transition-colors">
                  {d.name}
                </h3>
                <span className="text-xs text-slate-400 font-mono italic block">{d.scientificName}</span>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{d.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
                <span className="text-agri-400 font-semibold">View Full Remedial Plan →</span>
                <span className="text-slate-500 text-[11px]">Recovery: {d.recoveryTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Disease Detail Modal */}
      {activeModalDisease && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-bold text-agri-400 uppercase tracking-wider block">
                  {activeModalDisease.cropName} Pathogen Guide
                </span>
                <h2 className="text-2xl font-extrabold text-white">{activeModalDisease.name}</h2>
                <span className="text-xs text-slate-400 font-mono">{activeModalDisease.scientificName}</span>
              </div>
              <button
                onClick={() => setActiveModalDisease(null)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{activeModalDisease.description}</p>

            {/* Symptoms & Causes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-200">Symptoms</h4>
                <ul className="text-xs text-slate-400 space-y-1">
                  {activeModalDisease.symptoms.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-200">Causes & Environment</h4>
                <ul className="text-xs text-slate-400 space-y-1">
                  {activeModalDisease.causes.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Treatments */}
            <div className="space-y-3">
              <div className="bg-agri-950/40 p-4 rounded-2xl border border-agri-500/30 space-y-2">
                <h4 className="text-xs font-bold text-agri-300">Organic & Eco-Friendly Treatments</h4>
                <ul className="text-xs text-slate-200 space-y-1">
                  {activeModalDisease.organicTreatment.map((ot, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-agri-400 shrink-0" />
                      <span>{ot}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-purple-300">Chemical Pesticides & Dosages</h4>
                <ul className="text-xs text-slate-300 space-y-1">
                  {activeModalDisease.chemicalTreatment.map((ct, i) => (
                    <li key={i}>• {ct}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQs */}
            {activeModalDisease.faqs.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-agri-400" />
                  <span>Pathology FAQ</span>
                </h4>
                {activeModalDisease.faqs.map((faq, i) => (
                  <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                    <span className="font-semibold text-slate-200 block">Q: {faq.question}</span>
                    <p className="text-slate-400">{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
