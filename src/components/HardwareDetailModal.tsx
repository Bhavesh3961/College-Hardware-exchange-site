import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  Star, 
  Zap, 
  QrCode, 
  FileCheck,
  Phone,
  PhoneCall,
  MessageSquare,
  BadgePercent,
  Check,
  Tag,
  ShoppingBag,
  Repeat,
  DollarSign,
  Truck,
  Sparkles,
  Info
} from 'lucide-react';
import { HardwareItem, User, RentalRequest, UserLocation } from '../types';
import { HardwareImage } from './HardwareImage';
import { formatDistance } from '../utils/geoUtils';

interface HardwareDetailModalProps {
  item: HardwareItem | null;
  currentUser: User;
  onClose: () => void;
  onBookRental: (rental: RentalRequest) => void;
  userLocation?: UserLocation;
  initialMode?: 'rent' | 'buy';
}

export const HardwareDetailModal: React.FC<HardwareDetailModalProps> = ({
  item,
  currentUser,
  onClose,
  onBookRental,
  userLocation,
  initialMode = 'rent',
}) => {
  if (!item) return null;

  const [activeTab, setActiveTab] = useState<'rent' | 'buy'>(initialMode);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [rentalDays, setRentalDays] = useState(2);
  const [purpose, setPurpose] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [transactionType, setTransactionType] = useState<'rent' | 'buy'>('rent');

  // Bargain / Negotiated custom rate state
  const [negotiatedDailyRate, setNegotiatedDailyRate] = useState<number>(item.dailyRate);
  const [negotiatedBuyPrice, setNegotiatedBuyPrice] = useState<number>(item.buyPrice || item.dailyRate * 15);
  const [isBargainingOpen, setIsBargainingOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const activeDailyRate = negotiatedDailyRate;
  const totalRentalAmount = activeDailyRate * rentalDays;
  const depositAmount = item.deposit;
  const totalPayableRent = totalRentalAmount + depositAmount;
  const activeBuyPrice = item.allowBuy ? negotiatedBuyPrice : (item.buyPrice || item.dailyRate * 15);

  // Calculate dates
  const today = new Date();
  const startDateStr = today.toISOString().split('T')[0];
  const endDateObj = new Date(today);
  endDateObj.setDate(today.getDate() + rentalDays);
  const endDateStr = endDateObj.toISOString().split('T')[0];

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(item.lenderPhone || '+91 98230 45812');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedTerms) {
      alert('Please agree to the Hardware Terms & Conditions.');
      return;
    }

    const isBuy = activeTab === 'buy';
    const newPassCode = isBuy 
      ? `RH-BUY-${Math.floor(100000 + Math.random() * 900000)}`
      : `RH-RENT-${Math.floor(100000 + Math.random() * 900000)}`;

    const newRequest: RentalRequest = {
      id: `req-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      itemImage: item.images[0],
      category: item.category,
      transactionType: isBuy ? 'buy' : 'rent',
      renterPrn: currentUser.prn,
      renterName: currentUser.name,
      renterEmail: currentUser.email,
      renterDepartment: currentUser.department,
      ownerPrn: item.ownerPrn,
      ownerName: item.ownerName,
      startDate: startDateStr,
      endDate: isBuy ? startDateStr : endDateStr,
      totalDays: isBuy ? 0 : rentalDays,
      totalAmount: isBuy ? activeBuyPrice : totalRentalAmount,
      depositAmount: isBuy ? 0 : depositAmount,
      status: 'approved',
      pickupLocation: `${item.location} (${item.city})`,
      qrPassCode: newPassCode,
      purpose: purpose || (isBuy ? 'Outright purchase & permanent lab use' : 'Academic Lab & Prototyping use'),
      inspectionPassed: true,
      custodyTimeline: isBuy ? [
        {
          step: 'Direct Purchase Order Confirmed',
          timestamp: 'Just Now',
          status: 'done',
          description: `PRN ${currentUser.prn} purchased item outright for ₹${activeBuyPrice}.`
        },
        {
          step: 'Ownership Handover & Verification',
          timestamp: `Pickup Today at ${item.location}`,
          status: 'current',
          description: `Meet ${item.ownerName} to inspect hardware and complete final ownership transfer.`
        },
        {
          step: 'Ownership Transferred to Buyer',
          timestamp: 'Completed upon handover',
          status: 'upcoming',
          description: 'Hardware is permanently registered to your inventory.'
        }
      ] : [
        {
          step: 'Rental Booking Confirmed & QR Pass Issued',
          timestamp: 'Just Now',
          status: 'done',
          description: `PRN ${currentUser.prn} validated with ₹${depositAmount} escrow hold at ₹${activeDailyRate}/day`
        },
        {
          step: 'Handover Scheduled at Pickup Location',
          timestamp: `Pickup Today / Tomorrow at ${item.location}`,
          status: 'current',
          description: `Present QR Pass to lender (${item.ownerName}) for physical hardware checklist`
        },
        {
          step: 'Active Custody Period',
          timestamp: `${rentalDays} Days allocated (${startDateStr} to ${endDateStr})`,
          status: 'upcoming',
          description: 'Keep equipment in protective antistatic casing at all times'
        },
        {
          step: 'Return Inspection & Deposit Refund',
          timestamp: `Due on ${endDateStr} by 5:00 PM`,
          status: 'upcoming',
          description: `Security deposit of ₹${depositAmount} will be credited back automatically upon checklist completion`
        }
      ]
    };

    setTransactionType(isBuy ? 'buy' : 'rent');
    onBookRental(newRequest);
    setBookingSuccess(true);
  };

  const distanceLabel = formatDistance(item.calculatedDistance);
  const whatsappUrlRent = `https://wa.me/${(item.whatsappNumber || '919823045812').replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hi ${item.ownerName}, I saw your "${item.title}" on Rent Hardware. I'd like to rent it and discuss a negotiated rate for ${rentalDays} days.`
  )}`;
  const whatsappUrlBuy = `https://wa.me/${(item.whatsappNumber || '919823045812').replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hi ${item.ownerName}, I saw your "${item.title}" on Rent Hardware. I'd like to buy it outright and discuss a fair purchase price (Listed: ₹${item.buyPrice}).`
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-ambient-lg border border-[#E2E8F0] my-6 sm:my-8 flex flex-col max-h-[94vh]">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#f8f9fa] shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#0A1D37] text-white uppercase tracking-wider">
              {item.category.replace('_', ' ')}
            </span>
            {item.isLabGrade && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                Lab Grade Tested
              </span>
            )}
            {distanceLabel && (
              <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                <MapPin className="w-3 h-3 text-emerald-600" />
                {distanceLabel}
              </span>
            )}
          </div>
          <button
            id="btn-close-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#75777e] hover:text-[#0A1D37] hover:bg-[#edeeef] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs (Rent vs Buy) */}
        <div className="bg-[#0A1D37] px-4 sm:px-6 pt-3 pb-0 flex gap-2 shrink-0 border-b border-[#0A1D37]/30">
          <button
            onClick={() => setActiveTab('rent')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'rent'
                ? 'bg-white text-[#0A1D37] shadow-sm'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Repeat className={`w-4 h-4 ${activeTab === 'rent' ? 'text-[#C5A059]' : 'text-gray-400'}`} />
            <span>Rent Equipment</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0A1D37]/10 text-[#0A1D37]">
              ₹{item.dailyRate}/day
            </span>
          </button>

          {item.allowBuy && (
            <button
              onClick={() => setActiveTab('buy')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'buy'
                  ? 'bg-white text-[#B22222] shadow-sm'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <ShoppingBag className={`w-4 h-4 ${activeTab === 'buy' ? 'text-[#B22222]' : 'text-gray-400'}`} />
              <span>Buy Equipment</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#B22222]/10 text-[#B22222]">
                ₹{item.buyPrice} Buy
              </span>
            </button>
          )}
        </div>

        {/* Modal Content Scrollable */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {bookingSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0A1D37] font-headline">
                {transactionType === 'buy' ? 'Purchase Confirmed & Ownership Pass Issued!' : 'Rental Request Approved & Pass Issued!'}
              </h2>
              <p className="text-xs sm:text-sm text-[#44474d] max-w-md mx-auto">
                {transactionType === 'buy'
                  ? `Your purchase handover pass is ready. Contact ${item.ownerName} to collect your hardware at ${item.location} (${item.city}).`
                  : `Your rental pass has been generated. Show your QR pass for pickup at ${item.location} (${item.city}).`}
              </p>
              
              <div className="p-4 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] max-w-sm mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Item:</span>
                  <span className="font-bold text-[#0A1D37]">{item.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Lender / Seller:</span>
                  <span className="font-semibold text-[#0A1D37]">{item.ownerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#75777e]">Contact Phone:</span>
                  <a href={`tel:${item.lenderPhone}`} className="font-bold text-[#B22222] hover:underline flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {item.lenderPhone}
                  </a>
                </div>
                {transactionType === 'rent' ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-[#75777e]">Duration:</span>
                      <span className="font-semibold text-[#0A1D37]">{rentalDays} Days ({startDateStr} to {endDateStr})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#75777e]">Daily Rate:</span>
                      <span className="font-bold text-[#0A1D37]">₹{activeDailyRate}/day</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-[#E2E8F0]">
                      <span className="text-[#75777e]">Total Payable:</span>
                      <span className="font-bold text-[#C5A059]">₹{totalPayableRent} (₹{depositAmount} Refundable Deposit)</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-[#75777e]">Purchase Type:</span>
                      <span className="font-bold text-emerald-700">Outright Ownership Buy</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-[#E2E8F0]">
                      <span className="text-[#75777e]">Total Paid:</span>
                      <span className="font-bold text-[#B22222] text-sm">₹{activeBuyPrice}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#0A1D37] hover:bg-[#B22222] text-white font-bold text-xs rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  View in My Orders / Tracker
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Media & Key Header */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Images */}
                <div className="space-y-2">
                  <div className="h-56 sm:h-64 rounded-xl overflow-hidden bg-slate-900 border border-[#E2E8F0]">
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
                          className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            activeImageIndex === idx ? 'border-[#0A1D37]' : 'border-transparent opacity-70'
                          }`}
                        >
                          <HardwareImage src={img} alt="thumbnail" category={item.category} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Main Info & Lender Direct Call */}
                <div className="flex flex-col justify-between space-y-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0A1D37] font-headline mb-1">
                      {item.title}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-[#75777e] mb-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                        <strong className="text-[#0A1D37]">{item.rating}</strong> ({item.totalRentals} rentals)
                      </span>
                      <span>•</span>
                      <span className="text-[#0A1D37] font-medium">{item.condition}</span>
                      <span>•</span>
                      <span className="font-mono text-[10px]">{item.serialNumber}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#44474d] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Location & Distance Box */}
                    <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-1 text-xs mb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 font-semibold text-[#0A1D37]">
                          <MapPin className="w-4 h-4 text-[#B22222]" />
                          <span>{item.location}</span>
                        </div>
                        {distanceLabel && (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-full">
                            {distanceLabel} away
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#75777e] pl-5.5">
                        City: <strong className="text-[#0A1D37]">{item.city}, {item.state}</strong> {item.area ? `(${item.area})` : ''}
                      </p>
                    </div>

                    {/* Direct Lender Calling & Bargain Section */}
                    <div className="p-3.5 bg-gradient-to-r from-amber-50/70 to-orange-50/50 rounded-xl border border-amber-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img
                            src={item.ownerAvatar}
                            alt={item.ownerName}
                            className="w-8 h-8 rounded-full object-cover ring-2 ring-[#C5A059]"
                          />
                          <div>
                            <p className="text-xs font-bold text-[#0A1D37]">{item.ownerName}</p>
                            <p className="text-[10px] text-[#75777e]">{item.ownerDepartment}</p>
                          </div>
                        </div>

                        <span className="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold text-[10px] rounded-full">
                          Lender Contact
                        </span>
                      </div>

                      {/* Direct Call & WhatsApp Action Buttons */}
                      <div className="pt-1.5 flex items-center gap-2 flex-wrap sm:flex-nowrap">
                        <a
                          href={`tel:${item.lenderPhone}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-[#B22222] hover:bg-[#8f1b1b] text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>Direct Call &amp; Bargain</span>
                        </a>

                        <a
                          href={activeTab === 'buy' ? whatsappUrlBuy : whatsappUrlRent}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp Deal</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyPhone}
                          className="px-2.5 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-xs text-[#0A1D37] font-semibold transition-all cursor-pointer"
                          title="Copy phone number"
                        >
                          {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Phone className="w-3.5 h-3.5 text-gray-500" />}
                        </button>
                      </div>

                      {/* Custom Bargain Rate Adjustment Toggle */}
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setIsBargainingOpen(!isBargainingOpen)}
                          className="text-[11px] font-semibold text-[#B22222] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <BadgePercent className="w-3 h-3" />
                          {isBargainingOpen ? 'Hide price negotiation box' : activeTab === 'buy' ? 'Enter agreed custom purchase price' : 'Enter agreed custom daily rent rate'}
                        </button>

                        {isBargainingOpen && (
                          <div className="mt-2 p-2.5 bg-white rounded-lg border border-amber-200 text-xs space-y-2 animate-in fade-in">
                            <p className="text-[11px] text-[#44474d]">
                              Did you agree on a custom discount with {item.ownerName}? Enter the negotiated rate below:
                            </p>
                            {activeTab === 'rent' ? (
                              <div className="flex items-center gap-2">
                                <label className="text-[11px] font-semibold text-[#0A1D37]">Negotiated Rent (₹/day):</label>
                                <input
                                  type="number"
                                  min={item.minBargainRate || 5}
                                  max={item.dailyRate * 2}
                                  value={negotiatedDailyRate}
                                  onChange={(e) => setNegotiatedDailyRate(Math.max(1, parseInt(e.target.value) || item.dailyRate))}
                                  className="w-24 px-2 py-1 border border-gray-300 rounded text-xs font-bold text-[#0A1D37] focus:ring-1 focus:ring-[#0A1D37]"
                                />
                                <span className="text-[10px] text-emerald-600 font-semibold">
                                  {negotiatedDailyRate < item.dailyRate ? `Saved ₹${item.dailyRate - negotiatedDailyRate}/day!` : ''}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <label className="text-[11px] font-semibold text-[#0A1D37]">Negotiated Buy Price (₹):</label>
                                <input
                                  type="number"
                                  min={item.minBargainBuyPrice || 50}
                                  max={(item.buyPrice || 1000) * 2}
                                  value={negotiatedBuyPrice}
                                  onChange={(e) => setNegotiatedBuyPrice(Math.max(1, parseInt(e.target.value) || (item.buyPrice || 100)))}
                                  className="w-24 px-2 py-1 border border-gray-300 rounded text-xs font-bold text-[#B22222] focus:ring-1 focus:ring-[#B22222]"
                                />
                                <span className="text-[10px] text-emerald-600 font-semibold">
                                  {item.buyPrice && negotiatedBuyPrice < item.buyPrice ? `Saved ₹${item.buyPrice - negotiatedBuyPrice}!` : ''}
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Specs & Included Accessories */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E2E8F0]">
                <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#E2E8F0]">
                  <h4 className="text-xs font-bold text-[#0A1D37] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#C5A059]" />
                    Technical Specifications
                  </h4>
                  <ul className="space-y-1 text-xs text-[#44474d]">
                    {item.specs.map((spec, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#0A1D37] mt-1.5 shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#E2E8F0]">
                  <h4 className="text-xs font-bold text-[#0A1D37] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Included Accessories in Handover
                  </h4>
                  <ul className="space-y-1 text-xs text-[#44474d]">
                    {item.includedAccessories.map((acc, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{acc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Booking / Purchasing Form */}
              <form onSubmit={handleConfirmOrder} className="pt-4 border-t border-[#E2E8F0] space-y-4">
                {activeTab === 'rent' ? (
                  /* RENT FLOW */
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Duration Slider */}
                      <div>
                        <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                          Rental Duration: <span className="text-[#C5A059]">{rentalDays} Days</span>
                        </label>
                        <input
                          type="range"
                          min="1"
                          max={item.maxRentalDays || 14}
                          value={rentalDays}
                          onChange={(e) => setRentalDays(parseInt(e.target.value))}
                          className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#0A1D37]"
                        />
                        <div className="flex justify-between text-[10px] text-[#75777e] mt-1">
                          <span>1 Day</span>
                          <span>Max {item.maxRentalDays || 14} Days</span>
                        </div>
                      </div>

                      {/* Purpose */}
                      <div>
                        <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                          Academic Purpose / Project Title
                        </label>
                        <input
                          type="text"
                          required
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          placeholder="e.g. Embedded IoT review or Hackathon"
                          className="w-full px-3 py-2 border border-[#E2E8F0] rounded-xl text-xs text-[#0A1D37] focus:outline-none focus:ring-2 focus:ring-[#0A1D37]"
                        />
                      </div>
                    </div>

                    {/* Rent Summary Box */}
                    <div className="p-4 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-2 text-xs">
                      <div className="flex justify-between text-[#44474d]">
                        <span>Rental Rate ({rentalDays} days × ₹{activeDailyRate}/day):</span>
                        <span className="font-semibold text-[#0A1D37]">₹{totalRentalAmount}</span>
                      </div>
                      <div className="flex justify-between text-[#44474d]">
                        <span className="flex items-center gap-1">
                          Refundable Security Deposit:
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        </span>
                        <span className="font-semibold text-[#0A1D37]">₹{depositAmount} (100% Refundable)</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#E2E8F0] text-sm font-bold text-[#0A1D37]">
                        <span>Total Payable Now:</span>
                        <span className="text-[#C5A059] font-headline text-base">₹{totalPayableRent}</span>
                      </div>
                    </div>

                    {/* Terms Checkbox */}
                    <label className="flex items-start gap-2 text-xs text-[#44474d] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="mt-0.5 rounded text-[#0A1D37] focus:ring-[#0A1D37]"
                      />
                      <span>
                        I agree to the <strong>Rent Hardware Custody Terms</strong>, promising to return the hardware on or before {endDateStr} in intact condition.
                      </span>
                    </label>

                    {/* Submit Rent Button */}
                    <button
                      type="submit"
                      id="btn-confirm-rent"
                      className="w-full py-3 bg-[#0A1D37] hover:bg-[#183a6b] text-white font-bold text-xs sm:text-sm rounded-xl shadow-ambient-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Repeat className="w-4 h-4 text-[#C5A059]" />
                      <span>Rent Now — Generate Handover Pass</span>
                    </button>
                  </>
                ) : (
                  /* BUY FLOW */
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Buy Note */}
                      <div className="col-span-1 sm:col-span-2">
                        <label className="block text-xs font-bold text-[#0A1D37] mb-1">
                          Intended Ownership Use / Notes
                        </label>
                        <input
                          type="text"
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          placeholder="e.g. Permanent lab workstation component"
                          className="w-full px-3 py-2 border border-[#E2E8F0] rounded-xl text-xs text-[#0A1D37] focus:outline-none focus:ring-2 focus:ring-[#B22222]"
                        />
                      </div>
                    </div>

                    {/* Buy Summary Box */}
                    <div className="p-4 bg-red-50/50 rounded-xl border border-red-200/80 space-y-2 text-xs">
                      <div className="flex justify-between text-[#44474d]">
                        <span>Outright Purchase Price:</span>
                        <span className="font-semibold text-[#0A1D37]">₹{activeBuyPrice}</span>
                      </div>
                      <div className="flex justify-between text-[#44474d]">
                        <span className="flex items-center gap-1">
                          Ownership Transfer &amp; Handover Guarantee:
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        </span>
                        <span className="font-semibold text-emerald-700">Permanent Ownership</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-red-200 text-sm font-bold text-[#0A1D37]">
                        <span>Total Purchase Amount:</span>
                        <span className="text-[#B22222] font-headline text-base">₹{activeBuyPrice}</span>
                      </div>
                    </div>

                    {/* Terms Checkbox */}
                    <label className="flex items-start gap-2 text-xs text-[#44474d] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="mt-0.5 rounded text-[#B22222] focus:ring-[#B22222]"
                      />
                      <span>
                        I confirm this purchase and agree to meet {item.ownerName} at {item.location} ({item.city}) for physical inspection and handover.
                      </span>
                    </label>

                    {/* Submit Buy Button */}
                    <button
                      type="submit"
                      id="btn-confirm-buy"
                      className="w-full py-3 bg-[#B22222] hover:bg-[#8f1b1b] text-white font-bold text-xs sm:text-sm rounded-xl shadow-ambient-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Buy Now (₹{activeBuyPrice}) — Generate Purchase Pass</span>
                    </button>
                  </>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
