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
  School
} from 'lucide-react';
import { User } from '../types';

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
  const [department, setDepartment] = useState('School of Engineering');
  const [year, setYear] = useState('3rd Year B.Tech');
  const [password, setPassword] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prn.trim() || !name.trim() || !email.trim()) {
      alert('Please fill all required registration details.');
      return;
    }

    const newUser: User = {
      prn: prn.trim(),
      name: name.trim(),
      email: email.trim(),
      department: `${department} (${year})`,
      year: year,
      role: 'student',
      avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 500)}?w=150&auto=format&fit=crop&q=80`,
      trustScore: 5.0,
      completedExchanges: 0,
      isVerified: true,
      walletDeposit: 1500,
    };

    onRegisterSuccess(newUser);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-ambient-lg border border-[#E2E8F0] my-8">
        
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
            Register Student PRN
          </h2>
          <p className="text-xs text-gray-300">
            Join the ADYPU Peer Hardware Exchange Network
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="p-6 space-y-4 text-xs">
          
          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Student PRN / Roll Number *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <BadgeCheck className="w-4 h-4 text-[#75777e]" />
              </div>
              <input
                type="text"
                required
                value={prn}
                onChange={(e) => setPrn(e.target.value)}
                placeholder="e.g. 2023009981"
                className="w-full pl-9 pr-3 py-2.5 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-sm input-glow"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Shreya Joshi"
              className="w-full px-3 py-2.5 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-sm input-glow"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Campus Email ID (@adypu.edu.in) *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="w-4 h-4 text-[#75777e]" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="shreya.joshi@adypu.edu.in"
                className="w-full pl-9 pr-3 py-2.5 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-sm input-glow"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#44474d] mb-1">School / Dept</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              >
                <option value="School of Engineering">School of Engineering</option>
                <option value="School of Design">School of Design</option>
                <option value="School of Film & Media">School of Film &amp; Media</option>
                <option value="School of Architecture">School of Architecture</option>
                <option value="School of Management">School of Management</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Year of Study</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="Final Year">Final Year</option>
                <option value="Postgraduate / M.Tech">Postgraduate</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Set Account Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="w-4 h-4 text-[#75777e]" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-sm input-glow"
              />
            </div>
          </div>

          <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
            <span className="text-[11px] text-[#44474d]">
              New verified accounts receive an initial <strong>₹1,500 campus escrow deposit credit</strong> for instant prototyping loans!
            </span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#0A1D37] hover:bg-[#B22222] text-white font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Complete Campus Registration</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
