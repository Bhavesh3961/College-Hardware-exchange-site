import React, { useState } from 'react';
import { 
  X, 
  QrCode, 
  ShieldCheck, 
  Building2, 
  CheckCircle2, 
  Printer, 
  Copy, 
  Check, 
  MapPin, 
  User as UserIcon,
  Clock,
  Sparkles
} from 'lucide-react';
import { RentalRequest } from '../types';

interface HandoverQRModalProps {
  rental: RentalRequest | null;
  onClose: () => void;
  onSimulateScan: (rentalId: string) => void;
}

export const HandoverQRModal: React.FC<HandoverQRModalProps> = ({
  rental,
  onClose,
  onSimulateScan,
}) => {
  if (!rental) return null;

  const [copied, setCopied] = useState(false);
  const [checklist, setChecklist] = useState({
    casing: true,
    cables: true,
    powersOn: true,
    serialMatched: true,
  });

  const handleCopyCode = () => {
    navigator.clipboard.writeText(rental.qrPassCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-ambient-lg border border-[#E2E8F0] my-8">
        
        {/* Pass Header Banner */}
        <div className="bg-[#0A1D37] text-white p-5 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white p-1 mb-2 border border-white/20 shadow-sm overflow-hidden">
            <img 
              src="/adypu-crest.png" 
              alt="ADYPU Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="text-base font-bold font-headline tracking-tight">
            ADYPU Campus Equipment Pass
          </h2>
          <p className="text-[11px] text-gray-300">
            Authorized Custody &amp; Handover Token
          </p>
        </div>

        {/* Pass Body */}
        <div className="p-6 space-y-5">
          
          {/* Simulated QR Code Box */}
          <div className="bg-[#f8f9fa] border-2 border-dashed border-[#0A1D37]/30 rounded-2xl p-5 text-center flex flex-col items-center justify-center">
            {/* Visual SVG QR Representation */}
            <div className="w-48 h-48 bg-white p-3 rounded-xl shadow-sm border border-[#E2E8F0] flex flex-col items-center justify-center relative group">
              <div className="grid grid-cols-6 gap-1 w-full h-full p-1 bg-white">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className={`rounded-xs ${
                      (i % 2 === 0 && i % 3 !== 1) || i < 8 || i > 28 || i % 7 === 0
                        ? 'bg-[#0A1D37]'
                        : 'bg-[#0A1D37]/15'
                    }`}
                  />
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-9 h-9 bg-white rounded-lg p-1 shadow-md border border-[#C5A059] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-[#0A1D37]" />
                </div>
              </div>
            </div>

            {/* Pass Code */}
            <div className="mt-3 flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-[#0A1D37] tracking-wider">
                {rental.qrPassCode}
              </span>
              <button
                onClick={handleCopyCode}
                className="p-1 text-[#75777e] hover:text-[#0A1D37] rounded"
                title="Copy Pass Code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <span className="text-[10px] text-[#75777e] mt-0.5">Show this screen to the Lab Incharge or Student Lender</span>
          </div>

          {/* Student & Equipment Details */}
          <div className="space-y-2 text-xs">
            <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#75777e]">Equipment:</span>
                <span className="font-bold text-[#0A1D37] truncate max-w-[200px]">{rental.itemTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#75777e]">Holder PRN:</span>
                <span className="font-mono font-bold text-[#0A1D37]">{rental.renterPrn} ({rental.renterName})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#75777e]">Pickup / Return Desk:</span>
                <span className="text-[#44474d] text-right">{rental.pickupLocation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#75777e]">Custody Return Date:</span>
                <span className="font-bold text-[#B22222]">{rental.endDate} (5:00 PM)</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-[#E2E8F0]">
                <span className="text-[#75777e]">Escrow Security Deposit:</span>
                <span className="font-bold text-emerald-700">₹{rental.depositAmount} (Held)</span>
              </div>
            </div>
          </div>

          {/* Physical Handover Checklist */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0A1D37] block font-headline">
              Physical Inspection Checklist
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <label className="flex items-center gap-1.5 p-2 bg-[#f8f9fa] rounded-lg border border-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklist.casing}
                  onChange={(e) => setChecklist({ ...checklist, casing: e.target.checked })}
                  className="accent-[#0A1D37] rounded"
                />
                <span>Original Case &amp; Box</span>
              </label>
              <label className="flex items-center gap-1.5 p-2 bg-[#f8f9fa] rounded-lg border border-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklist.cables}
                  onChange={(e) => setChecklist({ ...checklist, cables: e.target.checked })}
                  className="accent-[#0A1D37] rounded"
                />
                <span>Cables &amp; Accessories</span>
              </label>
              <label className="flex items-center gap-1.5 p-2 bg-[#f8f9fa] rounded-lg border border-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklist.powersOn}
                  onChange={(e) => setChecklist({ ...checklist, powersOn: e.target.checked })}
                  className="accent-[#0A1D37] rounded"
                />
                <span>Powers on &amp; Tests OK</span>
              </label>
              <label className="flex items-center gap-1.5 p-2 bg-[#f8f9fa] rounded-lg border border-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklist.serialMatched}
                  onChange={(e) => setChecklist({ ...checklist, serialMatched: e.target.checked })}
                  className="accent-[#0A1D37] rounded"
                />
                <span>Serial Number Matches</span>
              </label>
            </div>
          </div>

          {/* Action to simulate scan */}
          <div className="pt-2">
            <button
              onClick={() => {
                onSimulateScan(rental.id);
                onClose();
              }}
              className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simulate Faculty / Owner Scan &amp; Verify Handover</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
