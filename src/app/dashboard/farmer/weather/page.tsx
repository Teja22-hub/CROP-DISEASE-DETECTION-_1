'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { CloudSun, Droplets, Wind, Sun, AlertTriangle, ShieldAlert, Thermometer } from 'lucide-react';

export default function WeatherRiskPage() {
  const { user } = useApp();

  const currentWeather = {
    temp: '27°C',
    condition: 'Partly Cloudy / High Relative Humidity',
    humidity: '88%',
    rainProb: '75%',
    windSpeed: '14 km/h',
    uvIndex: '6 (Moderate)',
    pressure: '1012 hPa',
    district: user.location
  };

  const weeklyForecast = [
    { day: 'Today', temp: '27°C / 21°C', humidity: '88%', rain: '75%', risk: 'HIGH (Late Blight)' },
    { day: 'Tomorrow', temp: '26°C / 20°C', humidity: '92%', rain: '85%', risk: 'HIGH (Rice Blast)' },
    { day: 'Thu', temp: '28°C / 22°C', humidity: '82%', rain: '45%', risk: 'MEDIUM' },
    { day: 'Fri', temp: '29°C / 23°C', humidity: '75%', rain: '20%', risk: 'LOW' },
    { day: 'Sat', temp: '30°C / 24°C', humidity: '70%', rain: '10%', risk: 'LOW' },
    { day: 'Sun', temp: '28°C / 22°C', humidity: '85%', rain: '60%', risk: 'MEDIUM' },
    { day: 'Mon', temp: '27°C / 21°C', humidity: '90%', rain: '80%', risk: 'HIGH' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <CloudSun className="w-6 h-6 text-amber-400" />
          <span>Monsoon Weather Radar & Disease Risk Forecasting</span>
        </h1>
        <p className="text-xs text-slate-400">Localized meteorological telemetry for preventative disease management in {user.location}</p>
      </div>

      {/* Current Weather Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="space-y-2">
          <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Live Telemetry</span>
          <div className="flex items-center gap-3">
            <Thermometer className="w-10 h-10 text-amber-400" />
            <div>
              <span className="text-4xl font-extrabold text-white">{currentWeather.temp}</span>
              <span className="block text-xs text-slate-300 font-medium">{currentWeather.condition}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <div>
              <span className="text-slate-400 block">Humidity</span>
              <span className="font-bold text-white text-sm">{currentWeather.humidity}</span>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-cyan-400" />
            <div>
              <span className="text-slate-400 block">Rain Probability</span>
              <span className="font-bold text-white text-sm">{currentWeather.rainProb}</span>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex items-center gap-2">
            <Wind className="w-4 h-4 text-slate-400" />
            <div>
              <span className="text-slate-400 block">Wind Speed</span>
              <span className="font-bold text-white text-sm">{currentWeather.windSpeed}</span>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" />
            <div>
              <span className="text-slate-400 block">UV Index</span>
              <span className="font-bold text-white text-sm">{currentWeather.uvIndex}</span>
            </div>
          </div>
        </div>

        {/* Automated Disease Risk Alert Box */}
        <div className="bg-red-950/40 border border-red-500/40 p-4 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 animate-pulse" />
            <span>Active High Risk Warning</span>
          </div>
          <p className="text-xs text-red-200 leading-relaxed">
            Relative Humidity exceeding 85% with rain probability at 75% creates optimal conditions for <span className="font-bold underline">Tomato Late Blight</span> and <span className="font-bold underline">Rice Blast</span> spore germination.
          </p>
          <span className="text-[10px] text-red-400 block font-semibold">
            Action: Apply preventative Copper Oxychloride spray within 24 hours.
          </span>
        </div>
      </div>

      {/* 7-Day Forecast Table */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white">7-Day Meteorological & Disease Forecast</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-3 px-4">Day</th>
                <th className="py-3 px-4">Temp Range</th>
                <th className="py-3 px-4">Humidity</th>
                <th className="py-3 px-4">Rainfall Prob.</th>
                <th className="py-3 px-4">Disease Risk Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {weeklyForecast.map((f, i) => (
                <tr key={i} className="hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-bold text-white">{f.day}</td>
                  <td className="py-3 px-4 text-slate-300">{f.temp}</td>
                  <td className="py-3 px-4 text-blue-300 font-medium">{f.humidity}</td>
                  <td className="py-3 px-4 text-cyan-300 font-medium">{f.rain}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                        f.risk.includes('HIGH')
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : f.risk.includes('MEDIUM')
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {f.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
