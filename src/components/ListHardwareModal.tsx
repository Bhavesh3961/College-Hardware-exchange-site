import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Cpu, 
  MapPin, 
  DollarSign, 
  Phone, 
  BadgePercent,
  Upload,
  ShoppingBag,
  Repeat
} from 'lucide-react';
import { HardwareItem, HardwareCategory, ItemCondition, User } from '../types';
import { POPULAR_LOCATIONS } from '../utils/geoUtils';

interface ListHardwareModalProps {
  currentUser: User;
  onClose: () => void;
  onAddHardware: (item: HardwareItem) => void;
}

export const ListHardwareModal: React.FC<ListHardwareModalProps> = ({
  currentUser,
  onClose,
  onAddHardware,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<HardwareCategory>('microcontrollers');
  const [description, setDescription] = useState('');
  const [dailyRate, setDailyRate] = useState(30);
  const [deposit, setDeposit] = useState(300);
  const [allowBuy, setAllowBuy] = useState(true);
  const [buyPrice, setBuyPrice] = useState(450);
  const [minBargainBuyPrice, setMinBargainBuyPrice] = useState(400);
  const [condition, setCondition] = useState<ItemCondition>('Lab Mint (A+)');
  const [city, setCity] = useState(currentUser.city || 'Pune');
  const [state, setState] = useState('Maharashtra');
  const [area, setArea] = useState('Shivajinagar / Central Campus');
  const [location, setLocation] = useState('Innovation Center / Lab 102');
  const [lenderPhone, setLenderPhone] = useState(currentUser.phone || '+91 98230 45812');
  const [allowBargain, setAllowBargain] = useState(true);
  const [minBargainRate, setMinBargainRate] = useState(25);
  const [isLabGrade, setIsLabGrade] = useState(false);
  const [maxDays, setMaxDays] = useState(10);
  const [specsInput, setSpecsInput] = useState('Tested in electronics lab\nIncludes original connection cable\nAnti-static protective packaging');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill all required fields');
      return;
    }

    const specsList = specsInput.split('\n').filter((s) => s.trim().length > 0);

    // Approximate coordinates based on city
    const matchedLoc = POPULAR_LOCATIONS.find((l) => l.city.toLowerCase() === city.toLowerCase()) || POPULAR_LOCATIONS[0];

    const newItem: HardwareItem = {
      id: `h-${Date.now()}`,
      title: title.trim(),
      category,
      department: currentUser.department,
      ownerPrn: currentUser.prn,
      ownerName: currentUser.name,
      ownerRole: currentUser.role,
      ownerAvatar: currentUser.avatar,
      ownerDepartment: currentUser.department,
      location: location.trim(),
      city: city.trim(),
      state: state.trim(),
      area: area.trim(),
      coordinates: matchedLoc ? { lat: matchedLoc.lat, lng: matchedLoc.lng } : { lat: 18.5308, lng: 73.8553 },
      lenderPhone: lenderPhone.trim(),
      whatsappNumber: lenderPhone.replace(/\D/g, ''),
      allowBargain,
      minBargainRate: Number(minBargainRate),
      dailyRate: Number(dailyRate),
      deposit: Number(deposit),
      allowBuy,
      buyPrice: allowBuy ? Number(buyPrice) : undefined,
      minBargainBuyPrice: allowBuy ? Number(minBargainBuyPrice) : undefined,
      status: 'available',
      condition,
      isLabGrade,
      isFacultyVerified: currentUser.role === 'faculty' || currentUser.role === 'lab_incharge',
      description: description.trim(),
      specs: specsList.length > 0 ? specsList : ['Standard functional hardware unit', 'Tested on network'],
      includedAccessories: ['Protective Pouch', 'Power/Connection Cable'],
      images: [imageUrl],
      maxRentalDays: Number(maxDays),
      totalRentals: 0,
      rating: 5.0,
      serialNumber: `RH-HW-${Math.floor(1000 + Math.random() * 9000)}`
    };

    onAddHardware(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-ambient-lg border border-[#E2E8F0] my-8 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#f8f9fa] shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0A1D37] text-[#C5A059] flex items-center justify-center font-bold">
              +
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0A1D37] font-headline">
                List Hardware on Rent Hardware Network
              </h2>
              <p className="text-[11px] text-[#75777e]">
                Owner PRN: <strong className="text-[#0A1D37] font-mono">{currentUser.prn}</strong>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-[#75777e] hover:text-[#0A1D37] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
          
          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Equipment / Module Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Raspberry Pi 4 8GB Starter Kit, Rigol Digital Multimeter"
              className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-sm input-glow"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Category</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              >
                <option value="microcontrollers">1. Microcontrollers &amp; SBCs</option>
                <option value="sensors">2. Sensors &amp; Input Modules</option>
                <option value="actuators_motors">3. Actuators, Motors &amp; Drivers</option>
                <option value="lab_tools">4. Lab Tools &amp; Measurement Gear</option>
                <option value="mechanical_fab">5. Mechanical, Fab &amp; 3D Printers</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Condition Rating</label>
              <select
                value={condition}
                onChange={(e: any) => setCondition(e.target.value)}
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              >
                <option value="Lab Mint (A+)">Lab Mint (A+) - Like New</option>
                <option value="Excellent">Excellent - Fully Functional</option>
                <option value="Good">Good - Minor Cosmetic Wear</option>
              </select>
            </div>
          </div>

          {/* Location & City details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0]">
            <div>
              <label className="block font-semibold text-[#44474d] mb-1">City / Region *</label>
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  const matched = POPULAR_LOCATIONS.find((l) => l.city === e.target.value);
                  if (matched) setState(matched.state);
                }}
                className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
              >
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Jaipur">Jaipur (Rajasthan)</option>
                <option value="Kota">Kota (Rajasthan)</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Hyderabad">Hyderabad</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Campus / Area</label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Shivajinagar, Lohegaon"
                className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Pickup Desk / Lab Room</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Innovation Center Lab 102"
                className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
              />
            </div>
          </div>

          {/* Phone & Direct Bargaining Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-amber-50/70 rounded-xl border border-amber-200">
            <div>
              <label className="block font-bold text-[#0A1D37] mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#B22222]" />
                Lender Direct Phone Number *
              </label>
              <input
                type="text"
                required
                value={lenderPhone}
                onChange={(e) => setLenderPhone(e.target.value)}
                placeholder="+91 98230 45812"
                className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow font-bold text-[#0A1D37]"
              />
              <span className="text-[10px] text-[#75777e]">Used for direct caller &amp; WhatsApp bargaining</span>
            </div>

            <div>
              <label className="block font-semibold text-[#44474d] mb-1 flex items-center gap-1">
                <BadgePercent className="w-3.5 h-3.5 text-[#C5A059]" />
                Min Acceptable Rent Bargain (₹/day)
              </label>
              <input
                type="number"
                min="0"
                value={minBargainRate}
                onChange={(e) => setMinBargainRate(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
              />
              <span className="text-[10px] text-[#75777e]">Lowest rate you are willing to negotiate for rent</span>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Description &amp; Notes</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="State what is included, any software installed, compatibility..."
              className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
            />
          </div>

          {/* Pricing Row: Rental & Buy Section */}
          <div className="p-3.5 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] space-y-3">
            <h4 className="font-bold text-[#0A1D37] flex items-center gap-1.5">
              <Repeat className="w-4 h-4 text-[#C5A059]" />
              Rental &amp; Deposit Terms
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-[#44474d] mb-1">Daily Rental Rate (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={dailyRate}
                  onChange={(e) => setDailyRate(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
                />
                <span className="text-[10px] text-[#75777e]">Set ₹0 for free peer lending</span>
              </div>

              <div>
                <label className="block font-semibold text-[#44474d] mb-1">Refundable Deposit (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
                />
                <span className="text-[10px] text-[#75777e]">Held safely in escrow balance</span>
              </div>

              <div>
                <label className="block font-semibold text-[#44474d] mb-1">Max Loan Days</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={maxDays}
                  onChange={(e) => setMaxDays(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-[#E2E8F0] rounded-xl text-xs input-glow"
                />
              </div>
            </div>
          </div>

          {/* Direct Buy / Purchase Option Section */}
          <div className="p-3.5 bg-red-50/60 rounded-xl border border-red-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 font-bold text-[#0A1D37] cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowBuy}
                  onChange={(e) => setAllowBuy(e.target.checked)}
                  className="rounded text-[#B22222] focus:ring-[#B22222]"
                />
                <span className="flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-[#B22222]" />
                  Enable Direct Buy Option (Allow buyers to purchase item outright)
                </span>
              </label>
            </div>

            {allowBuy && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block font-semibold text-[#44474d] mb-1">Outright Buy Price (₹) *</label>
                  <input
                    type="number"
                    min="1"
                    required={allowBuy}
                    value={buyPrice}
                    onChange={(e) => setBuyPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-red-200 rounded-xl text-xs input-glow font-bold text-[#B22222]"
                  />
                  <span className="text-[10px] text-[#75777e]">Total price for permanent ownership transfer</span>
                </div>

                <div>
                  <label className="block font-semibold text-[#44474d] mb-1">Min Acceptable Buy Bargain (₹)</label>
                  <input
                    type="number"
                    min="1"
                    value={minBargainBuyPrice}
                    onChange={(e) => setMinBargainBuyPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-red-200 rounded-xl text-xs input-glow"
                  />
                  <span className="text-[10px] text-[#75777e]">Lowest price you will accept if caller bargains</span>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Image Preview URL</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#44474d] mb-1">Key Specs / Features (one per line)</label>
            <textarea
              rows={3}
              value={specsInput}
              onChange={(e) => setSpecsInput(e.target.value)}
              className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow font-mono"
            />
          </div>

          <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#E2E8F0] flex items-center justify-between">
            <label className="flex items-center gap-2 font-medium text-[#0A1D37] cursor-pointer">
              <input
                type="checkbox"
                checked={isLabGrade}
                onChange={(e) => setIsLabGrade(e.target.checked)}
                className="rounded accent-[#0A1D37]"
              />
              <span>Mark as Official Lab Grade Equipment</span>
            </label>
            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#44474d] hover:bg-[#f3f4f5] rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-xs font-bold text-white bg-[#0A1D37] hover:bg-[#B22222] rounded-xl shadow-sm transition-all cursor-pointer"
            >
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
