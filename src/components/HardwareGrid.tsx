import React, { useState } from 'react';
import { 
  Cpu, 
  Glasses, 
  Activity, 
  Layers, 
  Sparkles, 
  Radar, 
  Camera, 
  MapPin, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Filter, 
  Building, 
  Zap,
  SlidersHorizontal,
  Flame
} from 'lucide-react';
import { HardwareItem, HardwareCategory, ItemStatus } from '../types';
import { HardwareImage } from './HardwareImage';

interface HardwareGridProps {
  items: HardwareItem[];
  selectedCategory: HardwareCategory;
  setSelectedCategory: (cat: HardwareCategory) => void;
  onSelectItem: (item: HardwareItem) => void;
  searchQuery: string;
}

const CATEGORIES: { id: HardwareCategory; label: string; icon: any }[] = [
  { id: 'all', label: 'All Campus Gear', icon: Sparkles },
  { id: 'microcontrollers', label: '1. Microcontrollers & SBCs', icon: Cpu },
  { id: 'sensors', label: '2. Sensors & Input Modules', icon: Radar },
  { id: 'actuators_motors', label: '3. Actuators & Motors', icon: Zap },
  { id: 'lab_tools', label: '4. Lab Tools & Meters', icon: Activity },
  { id: 'mechanical_fab', label: '5. Mechanical & Fab Tools', icon: Layers },
];

export const HardwareGrid: React.FC<HardwareGridProps> = ({
  items,
  selectedCategory,
  setSelectedCategory,
  onSelectItem,
  searchQuery,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'lab_grade'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'price_low' | 'price_high'>('featured');

  // Filter items
  const filteredItems = items.filter((item) => {
    // Category
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Status / Lab grade filter
    if (statusFilter === 'available' && item.status !== 'available') {
      return false;
    }
    if (statusFilter === 'lab_grade' && !item.isLabGrade) {
      return false;
    }
    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDept = item.department.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchOwner = item.ownerName.toLowerCase().includes(q);
      const matchLocation = item.location.toLowerCase().includes(q);
      const matchSpecs = item.specs.some(s => s.toLowerCase().includes(q));
      if (!matchTitle && !matchDept && !matchDesc && !matchOwner && !matchLocation && !matchSpecs) {
        return false;
      }
    }
    return true;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price_low') return a.dailyRate - b.dailyRate;
    if (sortBy === 'price_high') return b.dailyRate - a.dailyRate;
    return b.totalRentals - a.totalRentals; // default featured
  });

  const getStatusBadge = (status: ItemStatus) => {
    switch (status) {
      case 'available':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Available Now
          </span>
        );
      case 'on_rent':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#0A1D37]/10 text-[#0A1D37] border border-[#0A1D37]/20">
            <Clock className="w-3 h-3 text-[#0A1D37]" />
            On Rent
          </span>
        );
      case 'reserved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            Reserved
          </span>
        );
      case 'maintenance':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-700 border border-stone-300">
            Calibration
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* University Innovation Hub Hero Banner */}
      <div className="relative rounded-2xl bg-[#0A1D37] text-white p-6 sm:p-8 overflow-hidden shadow-ambient-lg border border-[#C5A059]/30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        
        {/* Crest watermark / floating crest in banner */}
        <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 items-center justify-center p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
          <img 
            src="/adypu-crest.png" 
            alt="Ajeenkya DY Patil University Crest" 
            className="w-28 h-28 object-contain drop-shadow-md"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white border border-white/15 text-xs font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Official ADYPU Student &amp; Lab Network</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-headline tracking-tight text-white mb-2">
            Campus Peer-to-Peer Hardware Pool
          </h1>
          <p className="text-sm sm:text-base text-gray-300 font-normal leading-relaxed mb-6">
            Borrow high-grade development gear, Arduino, ESP32, Raspberry Pi, Jetson Nano, sensors, oscilloscopes, multimeters, and fabrication tools directly from fellow students and research labs. Zero red tape, instant PRN verification.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
            <div>
              <p className="text-white/60 text-[11px]">Lab Verified Gear</p>
              <p className="text-base font-bold text-white font-headline">100% Tested</p>
            </div>
            <div>
              <p className="text-white/60 text-[11px]">Avg. Pickup Time</p>
              <p className="text-base font-bold text-[#C5A059] font-headline">15 Mins</p>
            </div>
            <div>
              <p className="text-white/60 text-[11px]">Security Deposit</p>
              <p className="text-base font-bold text-white font-headline">Auto-Refund</p>
            </div>
            <div>
              <p className="text-white/60 text-[11px]">Campus Locations</p>
              <p className="text-base font-bold text-white font-headline">6 FabLabs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#0A1D37] text-white shadow-ambient'
                  : 'bg-white text-[#44474d] hover:bg-[#f3f4f5] border border-[#E2E8F0]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-[#C5A059]' : 'text-[#75777e]'}`} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white rounded-xl border border-[#E2E8F0] shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-[#75777e] flex items-center gap-1 pl-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              statusFilter === 'all'
                ? 'bg-[#0A1D37] text-white'
                : 'bg-[#f8f9fa] text-[#44474d] hover:bg-[#edeeef]'
            }`}
          >
            All Items ({items.length})
          </button>
          <button
            onClick={() => setStatusFilter('available')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              statusFilter === 'available'
                ? 'bg-[#0A1D37] text-white'
                : 'bg-[#f8f9fa] text-[#44474d] hover:bg-[#edeeef]'
            }`}
          >
            Available Only
          </button>
          <button
            onClick={() => setStatusFilter('lab_grade')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
              statusFilter === 'lab_grade'
                ? 'bg-[#0A1D37] text-white'
                : 'bg-[#f8f9fa] text-[#44474d] hover:bg-[#edeeef]'
            }`}
          >
            <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
            Lab Grade Only
          </button>
        </div>

        <div className="flex items-center gap-2 justify-end">
          <span className="text-xs text-[#75777e]">Sort:</span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="text-xs font-medium bg-[#f8f9fa] border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-[#0A1D37] focus:outline-none input-glow cursor-pointer"
          >
            <option value="featured">Most Popular</option>
            <option value="rating">Highest Rated (★)</option>
            <option value="price_low">Rate: Low to High</option>
            <option value="price_high">Rate: High to Low</option>
          </select>
        </div>
      </div>

      {/* Hardware Items Grid */}
      {sortedItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0] p-8">
          <div className="w-16 h-16 rounded-full bg-[#f3f4f5] flex items-center justify-center mx-auto mb-3 text-[#75777e]">
            <Cpu className="w-8 h-8 opacity-60" />
          </div>
          <h3 className="font-headline font-bold text-base text-[#0A1D37] mb-1">No Hardware Matches Found</h3>
          <p className="text-xs text-[#44474d] max-w-md mx-auto mb-4">
            Try adjusting your search keywords or switching category filters. You can also post a request on the Wanted Board!
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setStatusFilter('all');
            }}
            className="px-4 py-2 bg-[#0A1D37] text-white text-xs font-semibold rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group bg-white rounded-2xl border border-[#E2E8F0] shadow-ambient hover:shadow-ambient-lg transition-all duration-300 overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1"
            >
              {/* Image Container with Badges */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gray-100">
                <HardwareImage
                  src={item.images[0]}
                  alt={item.title}
                  category={item.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  containerClassName="w-full h-full relative overflow-hidden"
                />
                
                {/* Status Badge overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {getStatusBadge(item.status)}
                  {item.isLabGrade && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/75 backdrop-blur-md text-[#C5A059] border border-[#C5A059]/40">
                      <ShieldCheck className="w-3 h-3" />
                      Lab Grade
                    </span>
                  )}
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[#0A1D37] text-xs font-bold shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  <span>{item.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category & Condition */}
                  <div className="flex items-center justify-between text-[11px] text-[#75777e] mb-1.5 font-medium">
                    <span className="capitalize">{item.department}</span>
                    <span className="text-[#0A1D37] font-semibold">{item.condition}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-headline font-bold text-base text-[#0A1D37] line-clamp-1 group-hover:text-[#B22222] transition-colors mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#44474d] line-clamp-2 mb-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Location Info */}
                  <div className="flex items-center gap-1.5 text-xs text-[#75777e] mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#B22222] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  {/* Owner & Department */}
                  <div className="flex items-center gap-2 p-2 bg-[#f8f9fa] rounded-xl mb-4 border border-[#E2E8F0]/60">
                    <img
                      src={item.ownerAvatar}
                      alt={item.ownerName}
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-[#C5A059]/50"
                    />
                    <div className="truncate text-left flex-1">
                      <p className="text-xs font-semibold text-[#0A1D37] truncate">{item.ownerName}</p>
                      <p className="text-[10px] text-[#75777e] truncate">{item.ownerDepartment}</p>
                    </div>
                  </div>
                </div>

                {/* Footer with Rate and Action */}
                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#75777e] uppercase tracking-wider block font-semibold">Daily Rate</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-[#C5A059] font-headline">
                        {item.dailyRate === 0 ? 'Free Exchange' : `₹${item.dailyRate}`}
                      </span>
                      {item.dailyRate > 0 && <span className="text-[11px] text-[#75777e]">/ day</span>}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0A1D37] group-hover:bg-[#B22222] transition-all cursor-pointer shadow-sm"
                  >
                    <span>Inspect &amp; Rent</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
