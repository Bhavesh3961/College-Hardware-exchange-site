import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  BadgeCheck, 
  Mail, 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles,
  School,
  GraduationCap,
  Loader2
} from 'lucide-react';
import { User } from '../types';
import { authenticateOrRegisterUser } from '../lib/firestoreService';

interface RegisterModalProps {
  onClose: () => void;
  onRegisterSuccess: (newUser: User) => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  onClose,
  onRegisterSuccess,
}) => {
  const [prn, setPrn] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeName, setCollegeName] = useState('Ajeenkya DY Patil University, Pune');
  const [department, setDepartment] = useState('Department of Computer & Electronics Engineering');
  const [year, setYear] = useState('3rd Year B.Tech / B.E.');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prn.trim() || !name.trim() || !email.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      const { user } = await authenticateOrRegisterUser(email.trim(), {
        prn: prn.trim(),
        name: name.trim(),
        collegeName: collegeName.trim(),
        department: `${department} (${year})`,
        year: year,
        role: 'student',
        walletDeposit: 2500,
        isVerified: true,
      });
      onRegisterSuccess(user);
    } catch (err) {
      console.warn('Firestore register error:', err);
      const fallbackUser: User = {
        prn: prn.trim(),
        name: name.trim(),
        email: email.trim(),
        collegeName: collegeName.trim(),
        department: `${department} (${year})`,
        year: year,
        role: 'student',
        avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 500)}?w=150&auto=format&fit=crop&q=80`,
        trustScore: 5.0,
        completedExchanges: 0,
        isVerified: true,
        walletDeposit: 2500,
      };
      onRegisterSuccess(fallbackUser);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 my-8 animate-scaleIn">
        
        {/* Header */}
        <div className="bg-[#0A1D37] text-white p-6 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 text-[#C5A059] mb-2 border border-white/20">
            <School className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold font-headline">
            Register for Hardware Rent Site
          </h2>
          <p className="text-xs text-gray-300">
            Universal Student &amp; Maker Hardware Exchange
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="p-6 space-y-3.5 text-xs">
          
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Your College / University *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <GraduationCap className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                required
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="e.g. ADYPU, COEP, MIT-WPU, IIT Bombay, etc."
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#0A1D37]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Student / Faculty ID (PRN) *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <BadgeCheck className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                required
                value={prn}
                onChange={(e) => setPrn(e.target.value)}
                placeholder="e.g. 2023009981 or STU-4412"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#0A1D37]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Patil"
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#0A1D37]"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Student Email Address (Any College) *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu.in or you@gmail.com"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#0A1D37]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. ECE / Robotics / AI"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Year of Study</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="Final Year">Final Year</option>
                <option value="M.Tech / PhD">M.Tech / PhD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#0A1D37]"
              />
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="text-[11px] text-emerald-900">
              Instant <strong>₹2,500 campus escrow deposit credit</strong> will be assigned to your new database record!
            </span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#0A1D37] hover:bg-[#B22222] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving to Firestore...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <span>Create Account &amp; Start Renting</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
