'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp, UserRole } from '@/context/AppContext';
import { Sprout, Lock, Mail, Shield, Stethoscope, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login, t } = useApp();

  const [email, setEmail] = useState('farmer.rajesh@crophealth.agri');
  const [password, setPassword] = useState('password123');
  const [selectedRole, setSelectedRole] = useState<UserRole>('FARMER');
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, selectedRole);
    if (selectedRole === 'FARMER') {
      router.push('/dashboard/farmer');
    } else if (selectedRole === 'EXPERT') {
      router.push('/dashboard/expert');
    } else {
      router.push('/dashboard/admin');
    }
  };

  const handleGoogleLogin = () => {
    login('google.user@crophealth.agri', selectedRole);
    router.push(selectedRole === 'FARMER' ? '/dashboard/farmer' : selectedRole === 'EXPERT' ? '/dashboard/expert' : '/dashboard/admin');
  };

  const handleForgotPassword = () => {
    setShowOtpModal(true);
  };

  const handleVerifyOtp = () => {
    if (otpInput === '1234' || otpInput.length === 4) {
      setOtpVerified(true);
      setTimeout(() => {
        setShowOtpModal(false);
        setOtpVerified(false);
      }, 1500);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full glass-card p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-agri-500 to-emerald-700 mx-auto flex items-center justify-center shadow-lg shadow-agri-500/30">
            <Sprout className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Welcome Back</h1>
          <p className="text-xs text-slate-400">Log in to manage crop disease scans and expert consultations</p>
        </div>

        {/* Role Selector Pills */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
            Select Your Platform Role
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
                onClick={() => setSelectedRole(item.role)}
                className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                  selectedRole === item.role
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

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-agri-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium text-slate-300">Password</label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[11px] text-agri-400 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-agri-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-agri-600 to-emerald-600 hover:from-agri-500 hover:to-emerald-500 text-white font-bold text-xs shadow-lg shadow-agri-600/30 flex items-center justify-center gap-2 transition-all"
          >
            <span>Log In as {selectedRole}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-800 w-full" />
          <span className="bg-slate-950 px-3 text-[10px] uppercase text-slate-500 font-bold">Or continue with</span>
        </div>

        {/* Google OAuth Simulation */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition-all"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
            />
            <path
              fill="#FBBC05"
              d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
            />
          </svg>
          <span>Sign in with Google</span>
        </button>

        <p className="text-center text-xs text-slate-400">
          Don't have an account?{' '}
          <Link href="/auth/register" className="text-agri-400 font-bold hover:underline">
            Register Here
          </Link>
        </p>

        {/* Forgot Password OTP Modal */}
        {showOtpModal && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-sm w-full space-y-4 text-center">
              <KeyRound className="w-8 h-8 text-agri-400 mx-auto" />
              <h3 className="text-base font-bold text-white">Reset Password via OTP</h3>
              <p className="text-xs text-slate-400">
                We sent a 4-digit verification code to <span className="text-slate-200 font-mono">{email}</span>. (Enter 1234)
              </p>
              <input
                type="text"
                maxLength={4}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="1234"
                className="w-32 mx-auto text-center py-2 text-lg font-mono tracking-widest bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-agri-500"
              />
              {otpVerified ? (
                <div className="flex items-center justify-center gap-1.5 text-xs text-agri-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>OTP Verified! Resetting password...</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowOtpModal(false)}
                    className="flex-1 py-2 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleVerifyOtp}
                    className="flex-1 py-2 text-xs bg-agri-500 hover:bg-agri-400 text-white font-bold rounded-xl"
                  >
                    Verify OTP
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
