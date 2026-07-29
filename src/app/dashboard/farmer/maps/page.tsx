'use client';

import React, { useState } from 'react';
import { NEARBY_CENTERS, AgriCenter } from '@/lib/mockData';
import { MapPin, Phone, Star, Navigation, Search, Building2, FlaskConical, ShoppingBag } from 'lucide-react';

export default function MapsPage() {
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedCenter, setSelectedCenter] = useState<AgriCenter>(NEARBY_CENTERS[0]);

  const filteredCenters = NEARBY_CENTERS.filter(
    (c) => selectedType === 'ALL' || c.type === selectedType
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-pink-400" />
            <span>Nearby Agricultural Infrastructure & Services</span>
          </h1>
          <p className="text-xs text-slate-400">Locate certified soil testing laboratories, fertilizer stores, and government agri offices</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {['ALL', 'Soil Testing Lab', 'Fertilizer Store', 'Government Office', 'Seed Store', 'Veterinary & Agri Clinic'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                selectedType === type
                  ? 'bg-pink-500 text-white border-pink-400 shadow-md shadow-pink-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Centers List */}
        <div className="lg:col-span-5 space-y-4 max-h-[600px] overflow-y-auto pr-1">
          {filteredCenters.map((center) => (
            <div
              key={center.id}
              onClick={() => setSelectedCenter(center)}
              className={`glass-card p-5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                selectedCenter.id === center.id
                  ? 'border-pink-500/60 bg-pink-950/20 shadow-lg'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-pink-400 uppercase tracking-wider block">
                  {center.type}
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{center.rating}</span>
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{center.name}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>{center.address}</span>
              </p>

              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-agri-400" />
                  <span>{center.phone}</span>
                </span>
                <span className="text-pink-400 font-bold bg-pink-500/10 px-2 py-0.5 rounded">
                  {center.distance}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Simulated Map View Container */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-agri-400" />
                <span>Interactive GIS Navigation Map</span>
              </span>
              <span className="text-xs text-slate-400 font-mono">
                GPS Lat: {selectedCenter.lat}, Lng: {selectedCenter.lng}
              </span>
            </div>

            {/* Visual Map Canvas Simulation */}
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center group">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Map Pins */}
              <div className="relative z-10 text-center space-y-3 p-6 bg-slate-900/90 border border-slate-800 rounded-2xl max-w-sm">
                <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 border border-pink-500/40 mx-auto flex items-center justify-center animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-white">{selectedCenter.name}</h3>
                <p className="text-xs text-slate-400">{selectedCenter.address}</p>
                <a
                  href={`https://maps.google.com/?q=${selectedCenter.lat},${selectedCenter.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-pink-500 hover:bg-pink-400 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open Google Maps Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
