import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Wallet, 
  Award, 
  CheckCircle2, 
  Plus, 
  Clock, 
  Building, 
  User as UserIcon,
  Sparkles,
  QrCode
} from 'lucide-react';
import { User, RentalRequest } from '../types';

interface UserProfileModalProps {
  user: User;
  onClose: () => void;
  rentals: RentalRequest[];
  onAddDeposit: (amount: number) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onClose,
  rentals,
  onAddDeposit,
}) => {
  const [depositAddInput, setDepositAddInput] = useState('1000');
  const [showAddMoney, setShowAddMoney] = useState(false);

  const handleTopup = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(depositAddInput);
    if (amt > 0) {
      onAddDeposit(amt);
      setShowAddMoney(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-ambient-lg border border-[#E2E8F0] my-8">
        
        {/* Profile Card Header */}
        <div className="bg-[#0A1D37] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#C5A059] shadow-md"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-lg font-bold font-headline">{user.name}</h2>
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              </div>
              <p className="text-xs text-gray-300 font-mono">PRN: {user.prn}</p>
              <p className="text-xs text-gray-300 mt-0.5">{user.department}</p>
            </div>
          </div>
        </div>

        {/* Body Metrics & Wallet */}
        <div className="p-6 space-y-5 text-xs">
          
          {/* Trust Score Banner */}
          <div className="p-4 bg-[#f8f9fa] rounded-2xl border border-[#E2E8F0] flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#75777e] block">ADYPU Campus Trust Rating</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xl font-bold text-[#0A1D37] font-headline">★ {user.trustScore.toFixed(2)}</span>
                <span className="text-[11px] text-emerald-700 font-semibold">(Verified Tier)</span>
              </div>
              <span className="text-[10px] text-[#75777e] block mt-0.5">
                {user.completedExchanges} successful exchanges with zero damaged returns
              </span>
            </div>
            <Award className="w-8 h-8 text-[#C5A059]" />
          </div>

          {/* Security Escrow Wallet */}
          <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-emerald-700" />
                <span className="font-bold text-emerald-900 font-headline">Campus Escrow Reserve</span>
              </div>
              <span className="text-base font-extrabold text-emerald-800 font-headline">
                ₹{user.walletDeposit}
              </span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Available buffer for hardware security deposits. Automatically unlocks when you return gear in verified condition.
            </p>

            {showAddMoney ? (
              <form onSubmit={handleTopup} className="mt-3 pt-3 border-t border-emerald-200 flex gap-2">
                <input
                  type="number"
                  value={depositAddInput}
                  onChange={(e) => setDepositAddInput(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-emerald-300 rounded-lg text-xs font-semibold text-emerald-900 flex-1"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddMoney(false)}
                  className="px-2 py-1.5 text-emerald-700"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <button
                onClick={() => setShowAddMoney(true)}
                className="mt-3 w-full py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Escrow Balance</span>
              </button>
            )}
          </div>

          {/* Past Exchanges Activity */}
          <div className="space-y-2">
            <h3 className="font-bold text-[#0A1D37] font-headline uppercase tracking-wider text-[11px]">
              Active &amp; Recent Custody Records ({rentals.length})
            </h3>
            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              {rentals.map((r) => (
                <div key={r.id} className="p-2.5 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] flex items-center justify-between">
                  <div className="truncate mr-2">
                    <p className="font-bold text-[#0A1D37] truncate">{r.itemTitle}</p>
                    <p className="text-[10px] text-[#75777e]">Pass: #{r.qrPassCode.slice(-6)} • {r.totalDays} Days</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 uppercase shrink-0">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Close button */}
          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-[#0A1D37] text-white rounded-xl font-bold"
            >
              Done
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
