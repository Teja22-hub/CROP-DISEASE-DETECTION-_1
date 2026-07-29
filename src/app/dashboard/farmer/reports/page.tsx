'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { FileText, Download, QrCode, Printer, CheckCircle2, ShieldCheck, Share2, X } from 'lucide-react';

export default function ReportsPage() {
  const { detectionHistory, user } = useApp();
  const [selectedReportId, setSelectedReportId] = useState<string>(
    detectionHistory[0]?.id || ''
  );
  const [showQrModal, setShowQrModal] = useState(false);

  const selectedReport = detectionHistory.find((r) => r.id === selectedReportId) || detectionHistory[0];

  const handlePrint = () => {
    window.print();
  };

  const handleExportCsv = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'ID,Crop,Disease,Severity,Confidence,Timestamp,Recovery\n' +
      detectionHistory
        .map(
          (d) =>
            `"${d.id}","${d.crop}","${d.disease}","${d.severity}","${d.confidence}%","${d.timestamp}","${d.recoveryTime}"`
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `CropShield_Scan_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-green-400" />
            <span>Crop Diagnostic Reports & Verification Center</span>
          </h1>
          <p className="text-xs text-slate-400">Generate certified PDF reports, export CSV data, and produce shareable QR codes</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-xs flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 text-agri-400" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setShowQrModal(true)}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-xs flex items-center gap-1.5"
          >
            <QrCode className="w-4 h-4 text-purple-400" />
            <span>Share QR Code</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-agri-500 hover:bg-agri-400 text-white font-bold text-xs shadow-lg shadow-agri-500/30 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print PDF Report</span>
          </button>
        </div>
      </div>

      {/* Select Active Report Dropdown */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-3 no-print">
        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Select Diagnostic Scan:</span>
        <select
          value={selectedReportId}
          onChange={(e) => setSelectedReportId(e.target.value)}
          className="flex-1 py-2 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-agri-500 font-medium"
        >
          {detectionHistory.map((r) => (
            <option key={r.id} value={r.id}>
              {r.timestamp} - {r.crop} ({r.disease}) - Confidence: {r.confidence}%
            </option>
          ))}
        </select>
      </div>

      {/* Printable Report Document Card */}
      {selectedReport && (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-2xl text-slate-200">
          {/* Document Header */}
          <div className="flex justify-between items-start border-b border-slate-800 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl font-bold text-white">CropShield AI</span>
                <span className="px-2 py-0.5 rounded bg-agri-500/20 text-agri-400 text-[10px] font-bold">
                  OFFICIAL PATHOLOGY DIAGNOSTIC REPORT
                </span>
              </div>
              <p className="text-xs text-slate-400">Issue Date: {selectedReport.timestamp}</p>
              <p className="text-xs text-slate-400">Farmer: {user.name} ({user.location})</p>
            </div>

            <div className="text-right space-y-1">
              <span className="text-xs font-mono font-bold text-agri-400 block">Report ID: #{selectedReport.id}</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 inline-block">
                Severity: {selectedReport.severity}
              </span>
            </div>
          </div>

          {/* Diagnostic Core Body */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold text-agri-400 uppercase tracking-wider block">Target Crop</span>
                <h2 className="text-xl font-extrabold text-white">{selectedReport.crop}</h2>
                <span className="text-xs text-slate-400 font-mono italic">{selectedReport.cropScientificName}</span>
              </div>

              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Identified Pathogen</span>
                <h3 className="text-lg font-bold text-white">{selectedReport.disease}</h3>
                <span className="text-xs text-slate-400 font-mono italic">{selectedReport.diseaseScientificName}</span>
              </div>

              <div className="pt-2">
                <span className="text-xs text-slate-400 block">AI Neural Network Confidence</span>
                <span className="text-2xl font-extrabold text-agri-400">{selectedReport.confidence}%</span>
              </div>
            </div>

            <img
              src={selectedReport.imageUrl}
              alt={selectedReport.crop}
              className="w-full h-48 object-cover rounded-2xl border border-slate-800 shadow-md"
            />
          </div>

          {/* Actionable Remedies Table */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Prescribed Action Plan</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-agri-950/40 border border-agri-500/30 p-4 rounded-2xl space-y-2">
                <span className="font-bold text-agri-300 block">Organic Remediation</span>
                <ul className="space-y-1 text-slate-300">
                  {selectedReport.organicTreatment.map((ot, i) => (
                    <li key={i}>• {ot}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-2">
                <span className="font-bold text-purple-300 block">Targeted Chemical Control</span>
                <ul className="space-y-1 text-slate-300">
                  {selectedReport.chemicalTreatment.map((ct, i) => (
                    <li key={i}>• {ct}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Expert Verification Note */}
          {selectedReport.expertNotes && (
            <div className="bg-blue-950/30 border border-blue-500/30 p-4 rounded-2xl text-xs space-y-1">
              <span className="font-bold text-blue-300 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-blue-400" /> Agriculture Expert Endorsement
              </span>
              <p className="text-blue-200 leading-relaxed">{selectedReport.expertNotes}</p>
            </div>
          )}
        </div>
      )}

      {/* Share QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-sm w-full space-y-4 text-center">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Report Share QR Code</h3>
              <button onClick={() => setShowQrModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-48 h-48 mx-auto bg-white p-4 rounded-2xl flex items-center justify-center shadow-lg">
              {/* Simulated QR Code SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-slate-950 fill-current">
                <rect x="10" y="10" width="30" height="30" />
                <rect x="15" y="15" width="20" height="20" fill="white" />
                <rect x="20" y="20" width="10" height="10" />
                <rect x="60" y="10" width="30" height="30" />
                <rect x="65" y="15" width="20" height="20" fill="white" />
                <rect x="70" y="20" width="10" height="10" />
                <rect x="10" y="60" width="30" height="30" />
                <rect x="15" y="65" width="20" height="20" fill="white" />
                <rect x="20" y="70" width="10" height="10" />
                <rect x="45" y="45" width="10" height="10" />
                <rect x="60" y="60" width="15" height="15" />
                <rect x="75" y="75" width="15" height="15" />
              </svg>
            </div>

            <p className="text-xs text-slate-400">
              Scan this QR code with any mobile camera to share diagnostic report #{selectedReport?.id} directly with field agronomists.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
