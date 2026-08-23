import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  QrCode, 
  MapPin, 
  ShieldCheck, 
  ChevronRight, 
  Calendar, 
  ArrowRight, 
  RotateCcw, 
  Check, 
  Download,
  AlertTriangle,
  Layers,
  Sparkles
} from 'lucide-react';
import { RentalRequest, User } from '../types';
import { HardwareImage } from './HardwareImage';

interface CustodyTimelineTrackerProps {
  rentals: RentalRequest[];
  currentUser: User;
  onOpenQRModal: (rental: RentalRequest) => void;
  onCompleteReturn: (rentalId: string) => void;
  onRequestExtension: (rentalId: string) => void;
}

export const CustodyTimelineTracker: React.FC<CustodyTimelineTrackerProps> = ({
  rentals,
  currentUser,
  onOpenQRModal,
  onCompleteReturn,
  onRequestExtension,
}) => {
  const [selectedRentalId, setSelectedRentalId] = useState<string>(rentals[0]?.id || '');
  const activeRental = rentals.find((r) => r.id === selectedRentalId) || rentals[0];

  if (!activeRental) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-ambient p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-[#f3f4f5] flex items-center justify-center mx-auto mb-4 text-[#75777e]">
          <Clock className="w-8 h-8 opacity-60" />
        </div>
        <h3 className="text-base font-bold text-[#0A1D37] font-headline mb-1">
          No Active Hardware Custody Records
        </h3>
        <p className="text-xs text-[#44474d] max-w-sm mx-auto mb-4">
          You currently do not have any borrowed university equipment or pending handovers.
        </p>
      </div>
    );
  }

  const getStatusBadge = (status: RentalRequest['status']) => {
    switch (status) {
      case 'in_custody':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            In Your Active Custody
          </span>
        );
      case 'approved':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-900 border border-blue-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
            Handover Ready (Pickup Scheduled)
          </span>
        );
      case 'return_pending':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-900 border border-purple-200">
            Return Inspection Pending
          </span>
        );
      case 'completed':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            Completed &amp; Deposit Refunded
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E2E8F0]">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0A1D37] font-headline">
            Hardware Custody &amp; Inventory Timeline
          </h2>
          <p className="text-xs text-[#44474d]">
            Official custody tracking ledger with automated verification and security escrow.
          </p>
        </div>
        
        {/* Quick Rental Switcher */}
        {rentals.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#75777e]">Select Item:</span>
            <select
              value={selectedRentalId}
              onChange={(e) => setSelectedRentalId(e.target.value)}
              className="text-xs font-semibold bg-white border border-[#E2E8F0] rounded-xl px-3 py-1.5 text-[#0A1D37] input-glow"
            >
              {rentals.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.itemTitle.slice(0, 30)}... ({r.status})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Grid: Card Details & Linear Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Current Item Card & QR Trigger */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-ambient p-5 space-y-4">
            
            <div className="flex items-start justify-between gap-2">
              {getStatusBadge(activeRental.status)}
              <span className="text-[10px] font-mono text-[#75777e]">Pass: #{activeRental.qrPassCode.slice(-6)}</span>
            </div>

            <div className="h-44 rounded-xl overflow-hidden bg-gray-100 border border-[#E2E8F0] relative">
              <HardwareImage
                src={activeRental.itemImage}
                alt={activeRental.itemTitle}
                category={activeRental.category}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 bg-black/75 backdrop-blur-md rounded-lg text-white text-[11px] font-medium flex items-center justify-between">
                <span>Hold Deposit:</span>
                <span className="font-bold text-[#C5A059]">₹{activeRental.depositAmount}</span>
              </div>
            </div>

            <div>
              <h3 className="font-headline font-bold text-base text-[#0A1D37] mb-1">
                {activeRental.itemTitle}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-[#75777e] mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#B22222] shrink-0" />
                <span className="truncate">{activeRental.pickupLocation}</span>
              </div>
              <p className="text-xs text-[#44474d] bg-[#f8f9fa] p-2.5 rounded-xl border border-[#E2E8F0]">
                <strong>Purpose:</strong> {activeRental.purpose}
              </p>
            </div>

            {/* Custody Dates */}
            <div className="p-3 bg-[#f3f4f5] rounded-xl text-xs space-y-1.5 border border-[#E2E8F0]">
              <div className="flex justify-between text-[#44474d]">
                <span>Custody Start:</span>
                <strong className="text-[#0A1D37]">{activeRental.startDate}</strong>
              </div>
              <div className="flex justify-between text-[#44474d]">
                <span>Scheduled Return:</span>
                <strong className="text-[#B22222]">{activeRental.endDate} (5:00 PM)</strong>
              </div>
              <div className="flex justify-between text-[#44474d] pt-1 border-t border-[#E2E8F0]">
                <span>Lender / Lab Contact:</span>
                <span className="font-semibold text-[#0A1D37]">{activeRental.ownerName}</span>
              </div>
            </div>

            {/* QR Pass Action */}
            <button
              onClick={() => onOpenQRModal(activeRental)}
              className="w-full py-3 px-4 bg-[#0A1D37] hover:bg-[#B22222] text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#C5A059]" />
              <span>Open Campus QR Handover Pass</span>
            </button>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => onRequestExtension(activeRental.id)}
                className="py-2 px-3 border border-[#E2E8F0] hover:bg-[#f8f9fa] rounded-xl text-xs font-semibold text-[#0A1D37] text-center transition-all cursor-pointer"
              >
                +2 Days Extension
              </button>
              <button
                onClick={() => onCompleteReturn(activeRental.id)}
                className="py-2 px-3 border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 rounded-xl text-xs font-bold text-emerald-800 text-center transition-all cursor-pointer"
              >
                Return Item Now
              </button>
            </div>

          </div>
        </div>

        {/* Right Col: Specialized Linear Inventory Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-ambient p-6 sm:p-7">
            
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
                <h3 className="font-headline font-bold text-base text-[#0A1D37]">
                  Custody Chain of Verification
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 bg-[#f3f4f5] rounded-full text-[#44474d] font-semibold border border-[#E2E8F0]">
                {activeRental.totalDays} Days Cycle
              </span>
            </div>

            {/* Linear Timeline Flow */}
            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E2E8F0]">
              {activeRental.custodyTimeline.map((step, idx) => {
                const isDone = step.status === 'done';
                const isCurrent = step.status === 'current';
                const isUpcoming = step.status === 'upcoming';

                return (
                  <div key={idx} className="relative group">
                    {/* Node Dot / Icon */}
                    <div 
                      className={`absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-white text-xs font-bold transition-all ${
                        isDone 
                          ? 'bg-emerald-600 text-white' 
                          : isCurrent 
                          ? 'bg-[#0A1D37] text-[#C5A059] ring-[#C5A059]/30 ring-8' 
                          : 'bg-[#f3f4f5] text-[#75777e] border border-[#E2E8F0]'
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <span>{idx + 1}</span>
                      )}
                    </div>

                    {/* Step Content */}
                    <div className={`p-4 rounded-xl transition-all ${
                      isCurrent 
                        ? 'bg-[#0A1D37] text-white shadow-ambient-lg border border-[#C5A059]/40' 
                        : isDone 
                        ? 'bg-[#f8f9fa] border border-[#E2E8F0]/80' 
                        : 'bg-white border border-[#E2E8F0]/40 opacity-70'
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <h4 className={`font-headline font-bold text-sm ${isCurrent ? 'text-[#C5A059]' : 'text-[#0A1D37]'}`}>
                          {step.step}
                        </h4>
                        <span className={`text-[11px] font-mono ${isCurrent ? 'text-gray-300' : 'text-[#75777e]'}`}>
                          {step.timestamp}
                        </span>
                      </div>
                      
                      <p className={`text-xs ${isCurrent ? 'text-gray-200' : 'text-[#44474d]'} leading-relaxed`}>
                        {step.description}
                      </p>

                      {isCurrent && (
                        <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between">
                          <span className="text-[11px] text-[#C5A059] font-medium flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            Next Step: Show Pass to lab incharge upon return
                          </span>
                          <button
                            onClick={() => onOpenQRModal(activeRental)}
                            className="px-3 py-1 bg-white text-[#0A1D37] hover:bg-[#C5A059] text-xs font-bold rounded-lg transition-colors"
                          >
                            View QR Code
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* University Custody Guarantee Box */}
            <div className="mt-8 p-4 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <div className="text-xs text-[#44474d]">
                <strong className="text-[#0A1D37] block font-bold mb-0.5">ADYPU Escrow Protection Guarantee</strong>
                All campus exchanges are backed by student PRN registry and equipment serial verification. Security deposits are released immediately upon faculty check-in scan.
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
