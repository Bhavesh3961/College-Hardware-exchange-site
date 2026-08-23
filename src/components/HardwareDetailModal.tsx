import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  User as UserIcon, 
  Star, 
  Layers, 
  Zap, 
  QrCode, 
  HelpCircle,
  FileCheck,
  Building
} from 'lucide-react';
import { HardwareItem, User, RentalRequest } from '../types';
import { HardwareImage } from './HardwareImage';

interface HardwareDetailModalProps {
  item: HardwareItem | null;
  currentUser: User;
  onClose: () => void;
  onBookRental: (rental: RentalRequest) => void;
}

export const HardwareDetailModal: React.FC<HardwareDetailModalProps> = ({
  item,
  currentUser,
  onClose,
  onBookRental,
}) => {
  if (!item) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [rentalDays, setRentalDays] = useState(2);
  const [purpose, setPurpose] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const totalRentalAmount = item.dailyRate * rentalDays;
  const depositAmount = item.deposit;
  const totalPayableNow = totalRentalAmount + depositAmount;

  // Calculate dates
  const today = new Date();
  const startDateStr = today.toISOString().split('T')[0];
  const endDateObj = new Date(today);
  endDateObj.setDate(today.getDate() + rentalDays);
  const endDateStr = endDateObj.toISOString().split('T')[0];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedTerms) {
      alert('Please agree to the ADYPU Equipment Custody Terms.');
      return;
    }

    const newPassCode = `ADYPU-PASS-${Math.floor(100000 + Math.random() * 900000)}`;

    const newRental: RentalRequest = {
      id: `req-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      itemImage: item.images[0],
      category: item.category,
      renterPrn: currentUser.prn,
      renterName: currentUser.name,
      renterEmail: currentUser.email,
      renterDepartment: currentUser.department,
      ownerPrn: item.ownerPrn,
      ownerName: item.ownerName,
      startDate: startDateStr,
      endDate: endDateStr,
      totalDays: rentalDays,
      totalAmount: totalRentalAmount,
      depositAmount: depositAmount,
      status: 'approved',
      pickupLocation: item.location,
      qrPassCode: newPassCode,
      purpose: purpose || 'Academic Lab & Prototyping use',
      inspectionPassed: true,
      custodyTimeline: [
        {
          step: 'Booking Confirmed & QR Pass Issued',
          timestamp: 'Just Now',
          status: 'done',
          description: `Student PRN ${currentUser.prn} validated with ₹${depositAmount} deposit lock`
        },
        {
          step: 'Handover Scheduled at Location',
          timestamp: `Pickup Today / Tomorrow at ${item.location}`,
          status: 'current',
          description: 'Present QR Pass to owner for physical hardware inspection'
        },
        {
          step: 'Active Custody Period',
          timestamp: `${rentalDays} Days allocated (${startDateStr} to ${endDateStr})`,
          status: 'upcoming',
          description: 'Keep equipment in protective casing at all times'
        },
        {
          step: 'Return Inspection & Deposit Refund',
          timestamp: `Due on ${endDateStr} by 5:00 PM`,
          status: 'upcoming',
          description: 'Security deposit will be credited back automatically upon checklist completion'
        }
      ]
    };

    onBookRental(newRental);
    setBookingSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-ambient-lg border border-[#E2E8F0] my-8 flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#f8f9fa] shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#0A1D37] text-white">
              {item.category.replace('_', ' ').toUpperCase()}
            </span>
            {item.isLabGrade && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                Lab Grade
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#75777e] hover:text-[#0A1D37] hover:bg-[#edeeef] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scrollable */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {bookingSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0A1D37] font-headline">
                Rental Request Approved &amp; Pass Issued!
              </h2>
              <p className="text-xs sm:text-sm text-[#44474d] max-w-md mx-auto">
                Your campus equipment handover pass has been generated. You can view your active custody timeline and show your QR pass for pickup at <strong className="text-[#0A1D37]">{item.location}</strong>.
              </p>
              <div className="p-4 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] max-w-sm mx-auto text-left text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Item:</span>
                  <span className="font-bold text-[#0A1D37]">{item.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Duration:</span>
                  <span className="font-semibold text-[#0A1D37]">{rentalDays} Days ({startDateStr} to {endDateStr})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Total Paid:</span>
                  <span className="font-bold text-[#C5A059]">₹{totalPayableNow} (₹{depositAmount} Refundable Deposit)</span>
                </div>
              </div>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#0A1D37] hover:bg-[#B22222] text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  View in Custody Tracker
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Media & Key Header */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Images */}
                <div className="space-y-2">
                  <div className="h-56 sm:h-64 rounded-xl overflow-hidden bg-gray-100 border border-[#E2E8F0]">
                    <HardwareImage
                      src={item.images[activeImageIndex] || item.images[0]}
                      alt={item.title}
                      category={item.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {item.images.length > 1 && (
                    <div className="flex gap-2">
                      {item.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIndex(idx)}
                          className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                            activeImageIndex === idx ? 'border-[#0A1D37]' : 'border-transparent opacity-70'
                          }`}
                        >
                          <HardwareImage src={img} alt="thumbnail" category={item.category} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Main Info */}
                <div className="flex flex-col justify-between space-y-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0A1D37] font-headline mb-1">
                      {item.title}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-[#75777e] mb-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                        <strong className="text-[#0A1D37]">{item.rating}</strong> ({item.totalRentals} exchanges)
                      </span>
                      <span>•</span>
                      <span className="text-emerald-700 font-semibold">{item.condition}</span>
                    </div>

                    <p className="text-xs text-[#44474d] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-[#0A1D37]">
                        <MapPin className="w-4 h-4 text-[#B22222] shrink-0" />
                        <span><strong>Pickup Location:</strong> {item.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#44474d]">
                        <UserIcon className="w-4 h-4 text-[#0A1D37] shrink-0" />
                        <span>Owner: <strong>{item.ownerName}</strong> ({item.ownerDepartment})</span>
                      </div>
                      {item.serialNumber && (
                        <div className="flex items-center gap-2 text-[#75777e] font-mono text-[11px]">
                          <FileCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                          <span>Campus Serial: {item.serialNumber}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing Box */}
                  <div className="p-4 bg-[#0A1D37] text-white rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-300 uppercase tracking-wider block font-semibold">Campus Rental Rate</span>
                      <span className="text-2xl font-extrabold text-[#C5A059] font-headline">
                        {item.dailyRate === 0 ? 'Free Exchange' : `₹${item.dailyRate}`}
                      </span>
                      {item.dailyRate > 0 && <span className="text-xs text-gray-300"> / day</span>}
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-gray-300 block">Security Deposit (Refundable)</span>
                      <span className="text-sm font-bold text-white">₹{item.deposit}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-[#0A1D37] font-headline flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#C5A059]" />
                  Technical Specifications &amp; Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.specs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 bg-[#f8f9fa] rounded-lg border border-[#E2E8F0]/70 text-xs text-[#191c1d]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Accessories */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#0A1D37] uppercase tracking-wider">
                  Included in Package
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {item.includedAccessories.map((acc, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white border border-[#E2E8F0] rounded-lg text-xs text-[#44474d] font-medium shadow-xs">
                      + {acc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Booking Configuration Form */}
              <form onSubmit={handleConfirmBooking} className="pt-4 border-t border-[#E2E8F0] space-y-4">
                <h3 className="text-sm font-bold text-[#0A1D37] font-headline">
                  Configure Rental Duration
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#44474d] mb-1">
                      Rental Period: <span className="text-[#0A1D37] font-bold">{rentalDays} Days</span> (Max: {item.maxRentalDays} days)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max={item.maxRentalDays}
                      value={rentalDays}
                      onChange={(e) => setRentalDays(parseInt(e.target.value))}
                      className="w-full accent-[#0A1D37] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#75777e] mt-1">
                      <span>1 Day</span>
                      <span>{Math.round(item.maxRentalDays / 2)} Days</span>
                      <span>{item.maxRentalDays} Days</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#44474d] mb-1">
                      Academic Purpose / Subject Note
                    </label>
                    <input
                      type="text"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      placeholder="e.g. Capstone review, IoT project..."
                      className="w-full px-3 py-2 text-xs bg-[#f8f9fa] border border-[#E2E8F0] rounded-lg text-[#191c1d] input-glow"
                    />
                  </div>
                </div>

                {/* Calculation Summary Card */}
                <div className="p-4 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-2 text-xs">
                  <div className="flex justify-between text-[#44474d]">
                    <span>Rental Fee ({rentalDays} days × ₹{item.dailyRate}/day):</span>
                    <span className="font-semibold text-[#0A1D37]">₹{totalRentalAmount}</span>
                  </div>
                  <div className="flex justify-between text-[#44474d]">
                    <span>Refundable Campus Security Deposit:</span>
                    <span className="font-semibold text-emerald-700">₹{depositAmount}</span>
                  </div>
                  <div className="flex justify-between text-[#0A1D37] font-bold pt-2 border-t border-[#E2E8F0] text-sm">
                    <span>Total Deposit Hold:</span>
                    <span className="text-[#C5A059] font-headline font-extrabold text-base">₹{totalPayableNow}</span>
                  </div>
                  <p className="text-[10px] text-[#75777e] italic">
                    * The ₹{depositAmount} security deposit is held in campus escrow and returned automatically when the hardware is verified at the drop-off station.
                  </p>
                </div>

                {/* Terms checkbox */}
                <label className="flex items-start gap-2 text-xs text-[#44474d] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="mt-0.5 rounded accent-[#0A1D37]"
                  />
                  <span>
                    I confirm that I am a verified ADYPU student/faculty with active PRN (<strong>{currentUser.prn}</strong>) and agree to maintain lab-grade equipment integrity.
                  </span>
                </label>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#44474d] hover:bg-[#edeeef] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#B22222] hover:bg-[#B22222]/90 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Confirm &amp; Generate QR Handover Pass</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
