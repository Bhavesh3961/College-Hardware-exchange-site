import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  Upload, 
  ShieldCheck, 
  Cpu, 
  MapPin, 
  DollarSign, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { HardwareItem, HardwareCategory, ItemCondition, User } from '../types';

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
  const [dailyRate, setDailyRate] = useState(100);
  const [deposit, setDeposit] = useState(600);
  const [condition, setCondition] = useState<ItemCondition>('Lab Mint (A+)');
  const [location, setLocation] = useState('Innovation Center / DYP Central Lab');
  const [isLabGrade, setIsLabGrade] = useState(false);
  const [maxDays, setMaxDays] = useState(7);
  const [specsInput, setSpecsInput] = useState('Pre-tested in lab\nIncludes USB-C cable\nCase included');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill all required fields');
      return;
    }

    const specsList = specsInput.split('\n').filter((s) => s.trim().length > 0);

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
      dailyRate: Number(dailyRate),
      deposit: Number(deposit),
      status: 'available',
      condition,
      isLabGrade,
      isFacultyVerified: currentUser.role === 'faculty' || currentUser.role === 'lab_incharge',
      description: description.trim(),
      specs: specsList.length > 0 ? specsList : ['Standard functional hardware unit', 'Tested on ADYPU network'],
      includedAccessories: ['Protective Pouch', 'Power/Connection Cable'],
      images: [imageUrl],
      maxRentalDays: Number(maxDays),
      totalRentals: 0,
      rating: 5.0,
      serialNumber: `ADYPU-HW-${Math.floor(1000 + Math.random() * 9000)}`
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
                List Hardware on Campus Network
              </h2>
              <p className="text-[11px] text-[#75777e]">
                Owner PRN: <strong className="text-[#0A1D37] font-mono">{currentUser.prn}</strong>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-[#75777e] hover:text-[#0A1D37]">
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
              placeholder="e.g. Raspberry Pi 5 8GB Starter Kit, Rigol Digital Multimeter"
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
                <option value="mechanical_fab">5. Mechanical, Fab &amp; Civil Tools</option>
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Daily Rental Rate (₹)</label>
              <input
                type="number"
                min="0"
                value={dailyRate}
                onChange={(e) => setDailyRate(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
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
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              />
              <span className="text-[10px] text-[#75777e]">Held safely in campus wallet</span>
            </div>

            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Max Loan Days</label>
              <input
                type="number"
                min="1"
                max="30"
                value={maxDays}
                onChange={(e) => setMaxDays(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#44474d] mb-1">Campus Handover Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Innovation Center Lab 304 / C-Block Cafe"
                className="w-full px-3 py-2 bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-xs input-glow"
              />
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
              className="px-4 py-2 text-xs font-semibold text-[#44474d] hover:bg-[#f3f4f5] rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-xs font-bold text-white bg-[#0A1D37] hover:bg-[#B22222] rounded-xl shadow-sm transition-all"
            >
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
