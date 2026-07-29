'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp, UserRole } from '@/context/AppContext';
import { Language } from '@/lib/i18n';
import {
  Sprout,
  Bell,
  Globe,
  Sun,
  Moon,
  UserCheck,
  LogOut,
  Shield,
  Stethoscope,
  ChevronDown,
  Menu,
  X,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const {
    language,
    setLanguage,
    t,
    theme,
    toggleTheme,
    role,
    setRole,
    user,
    isLoggedIn,
    logout,
    notifications,
    markNotificationRead,
    clearNotifications
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const roleLabels: Record<UserRole, { label: string; icon: React.ReactNode; color: string }> = {
    FARMER: { label: t.roles.farmer, icon: <Sprout className="w-4 h-4 text-agri-400" />, color: 'bg-agri-500/20 text-agri-300 border-agri-500/30' },
    EXPERT: { label: t.roles.expert, icon: <Stethoscope className="w-4 h-4 text-blue-400" />, color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    ADMIN: { label: t.roles.admin, icon: <Shield className="w-4 h-4 text-purple-400" />, color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' }
  };

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/dashboard/farmer/detect', label: t.nav.detect },
    { href: '/dashboard/farmer/history', label: t.nav.history },
    { href: '/dashboard/farmer/library', label: t.nav.library },
    { href: '/dashboard/farmer/weather', label: t.nav.weather },
    { href: '/dashboard/farmer/chat', label: t.nav.assistant },
    { href: '/dashboard/farmer/maps', label: t.nav.maps },
    { href: '/dashboard/farmer/community', label: t.nav.community },
  ];

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agri-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-agri-500/30 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-agri-400 bg-clip-text text-transparent">
                {t.appName}
              </span>
              <span className="block text-[10px] uppercase tracking-wider font-semibold text-agri-400">
                AI Plant Health
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-agri-500/20 text-agri-400 border border-agri-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Quick Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${roleLabels[role].color}`}
                title="Switch Platform View / Role"
              >
                {roleLabels[role].icon}
                <span>{roleLabels[role].label}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {isRoleMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl p-1 z-50">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Dashboard View
                  </div>
                  {(['FARMER', 'EXPERT', 'ADMIN'] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setRole(r);
                        setIsRoleMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs rounded-lg transition-colors text-left ${
                        role === r
                          ? 'bg-agri-500/20 text-agri-300 font-semibold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {roleLabels[r].icon}
                      <span>{roleLabels[r].label}</span>
                    </button>
                  ))}
                  <div className="border-t border-slate-800 my-1 pt-1">
                    <Link
                      href={
                        role === 'FARMER'
                          ? '/dashboard/farmer'
                          : role === 'EXPERT'
                          ? '/dashboard/expert'
                          : '/dashboard/admin'
                      }
                      onClick={() => setIsRoleMenuOpen(false)}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-agri-400 hover:bg-agri-500/10 rounded-lg font-medium"
                    >
                      Go to {roleLabels[role].label} Hub →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
              {(['en', 'hi', 'te'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-1 text-xs rounded font-semibold transition-colors ${
                    language === lang
                      ? 'bg-agri-500 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang === 'en' ? 'EN' : lang === 'hi' ? 'हिंदी' : 'తెలుగు'}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={clearNotifications}
                        className="text-[11px] text-agri-400 hover:underline"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-2 py-2">
                    {notifications.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-500">No notifications</div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                            n.read
                              ? 'bg-slate-950/40 border-slate-800 text-slate-400'
                              : 'bg-agri-950/30 border-agri-500/30 text-slate-200 font-medium'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-bold mb-1">
                            {n.type === 'WEATHER_WARNING' ? (
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                            ) : (
                              <CheckCircle className="w-3.5 h-3.5 text-agri-400" />
                            )}
                            <span>{n.title}</span>
                          </div>
                          <p className="text-[11px] leading-relaxed text-slate-400">{n.message}</p>
                          <span className="block mt-1 text-[9px] text-slate-500 text-right">{n.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile / Auth */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <span className="text-xl" title={user.name}>
                  {user.avatar}
                </span>
                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-agri-600 to-emerald-600 hover:from-agri-500 hover:to-emerald-500 text-white font-semibold text-xs shadow-md shadow-agri-600/30 transition-all"
              >
                {t.nav.login}
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 p-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-lg text-sm font-medium ${
                pathname === link.href ? 'bg-agri-500/20 text-agri-400' : 'text-slate-300'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
