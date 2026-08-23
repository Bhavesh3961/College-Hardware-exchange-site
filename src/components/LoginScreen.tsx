import React, { useState } from 'react';
import { Building2, BadgeCheck, Mail, Lock, ArrowRight, ShieldCheck, UserCheck, Sparkles, KeyRound } from 'lucide-react';
import { User } from '../types';
import { DEMO_USERS } from '../data/initialData';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onOpenRegister: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onOpenRegister }) => {
  const [prn, setPrn] = useState('2021001234');
  const [email, setEmail] = useState('aarav.sharma@adypu.edu.in');
  const [password, setPassword] = useState('adypu2024');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prn.trim() || !email.trim()) {
      setError('Please provide your valid ADYPU Student PRN and Campus Email.');
      return;
    }

    // Match with existing demo users or create custom session
    const existing = DEMO_USERS.find(
      (u) => u.prn.toLowerCase() === prn.trim().toLowerCase() || u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existing) {
      onLogin(existing);
    } else {
      const newUser: User = {
        prn: prn.trim(),
        name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        email: email.trim(),
        department: 'School of Engineering (ADYPU)',
        year: 'Student Member',
        role: 'student',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        trustScore: 5.0,
        completedExchanges: 0,
        isVerified: true,
        walletDeposit: 2000,
      };
      onLogin(newUser);
    }
  };

  const handleQuickDemo = (user: User) => {
    setPrn(user.prn);
    setEmail(user.email);
    setPassword('adypu2024');
    setError(null);
    onLogin(user);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-10 relative overflow-hidden">
      {/* Decorative Ambient Background Blobs */}
      <div 
        className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"
        style={{ backgroundColor: '#b6c7e9' }}
      />
      <div 
        className="absolute bottom-[-10%] right-[-5%] w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"
        style={{ backgroundColor: '#e9c176' }}
      />

      <div className="w-full max-w-md relative z-10">
        {/* Quick Demo Switcher Pill */}
        <div className="mb-4 p-2.5 bg-white/80 backdrop-blur-md rounded-xl border border-[#E2E8F0] shadow-ambient text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0A1D37] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Instant Demo Sign-in:</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {DEMO_USERS.map((demo) => (
              <button
                key={demo.prn}
                type="button"
                onClick={() => handleQuickDemo(demo)}
                className="px-2 py-1.5 text-[11px] font-medium bg-[#f8f9fa] hover:bg-[#0A1D37] hover:text-white rounded-lg border border-[#E2E8F0] transition-all text-[#191c1d] flex flex-col items-center justify-center truncate"
                title={`Sign in as ${demo.name} (${demo.role})`}
              >
                <span className="truncate w-full font-bold">{demo.name.split(' ')[0]}</span>
                <span className="text-[9px] opacity-75 capitalize">{demo.role === 'lab_incharge' ? 'Lab Head' : 'Student'}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Login Card Matching Provided Design Exactness */}
        <div className="glass-panel rounded-xl shadow-ambient-lg p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-md mb-3 border border-[#E2E8F0] p-2 overflow-hidden">
              <img 
                src="/adypu-crest.png" 
                alt="ADYPU Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#f3f4f5] text-[#0A1D37] border border-[#E2E8F0]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                ADYPU Pune Campus Network
              </span>
            </div>
            <h1 className="text-2xl font-bold text-[#0A1D37] tracking-tight mb-1 font-headline">
              ADYPU Hardware Exchange
            </h1>
            <p className="text-xs sm:text-sm text-[#44474d] font-normal">
              Ajeenkya DY Patil University, Pune - Campus P2P Network
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#44474d] mb-1" htmlFor="prn">
                Student PRN / Roll Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <BadgeCheck className="w-5 h-5 text-[#44474d] opacity-70" />
                </div>
                <input
                  id="prn"
                  name="prn"
                  type="text"
                  required
                  value={prn}
                  onChange={(e) => setPrn(e.target.value)}
                  placeholder="e.g., 2021001234"
                  className="block w-full pl-10 pr-3.5 py-3 border border-[#E2E8F0] rounded-lg bg-white text-[#191c1d] text-sm placeholder-[#75777e] transition-all duration-200 input-glow"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#44474d] mb-1" htmlFor="email">
                ADYPU Campus Email ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-[#44474d] opacity-70" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@adypu.edu.in"
                  className="block w-full pl-10 pr-3.5 py-3 border border-[#E2E8F0] rounded-lg bg-white text-[#191c1d] text-sm placeholder-[#75777e] transition-all duration-200 input-glow"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#44474d] mb-1" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-[#44474d] opacity-70" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-3.5 py-3 border border-[#E2E8F0] rounded-lg bg-white text-[#191c1d] text-sm placeholder-[#75777e] transition-all duration-200 input-glow"
                />
              </div>
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => alert('Password reset link sent to your registered campus email.')}
                  className="text-xs text-[#0A1D37] hover:text-[#B22222] font-medium transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                id="btn-sign-in-prn"
                className="w-full flex justify-center items-center py-3 px-4 rounded-lg shadow-sm text-sm font-bold text-white bg-[#0A1D37] hover:bg-[#0A1D37]/90 active:scale-[0.99] transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-[#0A1D37] cursor-pointer"
              >
                Sign In with Student ID
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>

              <button
                type="button"
                id="btn-register-prn"
                onClick={onOpenRegister}
                className="w-full flex justify-center items-center py-3 px-4 border border-[#E2E8F0] rounded-lg shadow-sm text-sm font-medium text-[#0A1D37] bg-white hover:bg-[#f3f4f5] transition-all duration-200 cursor-pointer"
              >
                New on Campus? Register your PRN
              </button>
            </div>
          </form>

          {/* Security Badge */}
          <div className="mt-6 flex items-center justify-center p-3 bg-[#f3f4f5] rounded-lg border border-[#E2E8F0]">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] mr-2 shrink-0" />
            <span className="text-xs text-[#44474d] text-center font-medium">
              Restricted to verified ADYPU Students &amp; Faculty
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
