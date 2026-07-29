'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp, UserRole } from '@/context/AppContext';
import { Sprout, User, Mail, Lock, Phone, MapPin, Shield, Stethoscope, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Anantapur, Andhra Pradesh');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('FARMER');
  const [agreed, setAgreed] = useState(true);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpInput, setOtpInput] = useState('');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpModal(true);
  };

  const handleCompleteRegistration = () => {
    login(email || 'farmer.new@crophealth.agri', role);
    setShowOtpModal(false);
    if (role === 'FARMER') router.push('/dashboard/farmer');
    else if (role === 'EXPERT') router.push('/dashboard/expert');
    else router.push('/dashboard/admin');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full glass-card p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-agri-500 to-emerald-700 mx-auto flex items-center justify-center shadow-lg shadow-agri-500/30">
            <Sprout className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Create CropShield Account</h1>
          <p className="text-xs text-slate-400">Join 50,000+ farmers & agriculture specialists</p>
        </div>

        {/* Role Selection */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
            Register As:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { role: 'FARMER' as UserRole, label: 'Farmer', icon: <Sprout className="w-3.5 h-3.5" /> },
              { role: 'EXPERT' as UserRole, label: 'Expert', icon: <Stethoscope className="w-3.5 h-3.5" /> },
              { role: 'ADMIN' as UserRole, label: 'Admin', icon: <Shield className="w-3.5 h-3.5" /> },
            ].map((item) => (
              <button
                key={item.role}
                type="button"
                onClick={() => setRole(item.role)}
                className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                  role === item.role
                    ? 'bg-agri-500 text-white border-agri-400 shadow-md shadow-agri-500/20'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="Ramesh Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="ramesh@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">District / Region</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-agri-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="rounded bg-slate-900 border-slate-800 text-agri-500 focus:ring-0"
            />
            <label htmlFor="terms" className="text-xs text-slate-400">
              I agree to the <span className="text-agri-400">Terms of Service</span> and ICAR Crop Advisory guidelines.
            </label>
          </div>

          <button
            type="submit"
            disabled={!agreed}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-agri-600 to-emerald-600 hover:from-agri-500 hover:to-emerald-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-agri-600/30 transition-all"
          >
            Create {role} Account & Verify Email
          </button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Already registered?{' '}
          <Link href="/auth/login" className="text-agri-400 font-bold hover:underline">
            Log In
          </Link>
        </p>

        {/* OTP Verification Modal */}
        {showOtpModal && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-sm w-full space-y-4 text-center">
              <CheckCircle2 className="w-10 h-10 text-agri-400 mx-auto" />
              <h3 className="text-base font-bold text-white">Email Verification OTP</h3>
              <p className="text-xs text-slate-400">
                We sent a 4-digit code to <span className="text-slate-200">{email || 'your email'}</span> to complete registration.
              </p>
              <input
                type="text"
                maxLength={4}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="8899"
                className="w-32 mx-auto text-center py-2 text-lg font-mono tracking-widest bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-agri-500"
              />
              <button
                onClick={handleCompleteRegistration}
                className="w-full py-2.5 bg-agri-500 hover:bg-agri-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-agri-500/30"
              >
                Confirm Verification & Open Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
