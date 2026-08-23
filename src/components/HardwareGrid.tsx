import React, { useState } from 'react';
import { 
  Cpu, 
  Activity, 
  Layers, 
  Sparkles, 
  Radar, 
  MapPin, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Clock, 
  Filter, 
  Zap,
  PhoneCall,
  Navigation,
  CheckCircle2,
  SlidersHorizontal,
  Compass,
  Building,
  ShoppingBag,
  Repeat
} from 'lucide-react';
import { HardwareItem, HardwareCategory, ItemStatus, UserLocation } from '../types';
import { HardwareImage } from './HardwareImage';
import { RentHardwareLogo } from './RentHardwareLogo';
import { formatDistance } from '../utils/geoUtils';

interface HardwareGridProps {
  items: HardwareItem[];
  selectedCategory: HardwareCategory;
  setSelectedCategory: (cat: HardwareCategory) => void;
  onSelectItem: (item: HardwareItem, initialMode?: 'rent' | 'buy') => void;
  searchQuery: string;
  userLocation: UserLocation;
  onRequestGpsLocation: () => void;
}

const CATEGORIES: { id: HardwareCategory; label: string; icon: any }[] = [
  { id: 'all', label: 'All Hardware Hubs', icon: Sparkles },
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
  userLocation,
  onRequestGpsLocation,
}) => {
  const [dealTypeFilter, setDealTypeFilter] = useState<'all' | 'rent_only' | 'buy_only' | 'lab_grade'>('all');
  const [locationRadiusFilter, setLocationRadiusFilter] = useState<'all' | 'same_city' | 'within_50km'>('all');
  const [sortBy, setSortBy] = useState<'proximity' | 'featured' | 'rating' | 'price_low' | 'price_high'>('proximity');

  // Filter items
  const filteredItems = items.filter((item) => {
    // Category
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Deal type filter
    if (dealTypeFilter === 'rent_only' && item.status !== 'available') {
      return false;
    }
    if (dealTypeFilter === 'buy_only' && !item.allowBuy) {
      return false;
    }
    if (dealTypeFilter === 'lab_grade' && !item.isLabGrade) {
      return false;
    }
    // Distance / Location Radius filter
    if (locationRadiusFilter === 'same_city' && userLocation.city) {
      if (item.city.toLowerCase() !== userLocation.city.toLowerCase()) {
        return false;
      }
    }
    if (locationRadiusFilter === 'within_50km' && item.calculatedDistance !== undefined) {
      if (item.calculatedDistance > 50) {
        return false;
      }
    }
    // Search Query (Deep search across title, city, state, area, department, description, specs)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDept = item.department.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchOwner = item.ownerName.toLowerCase().includes(q);
      const matchLocation = item.location.toLowerCase().includes(q);
      const matchCity = item.city?.toLowerCase().includes(q);
      const matchState = item.state?.toLowerCase().includes(q);
      const matchArea = item.area?.toLowerCase().includes(q);
      const matchSpecs = item.specs.some(s => s.toLowerCase().includes(q));
      if (!matchTitle && !matchDept && !matchDesc && !matchOwner && !matchLocation && !matchCity && !matchState && !matchArea && !matchSpecs) {
        return false;
      }
    }
    return true;
  });

  // Sort items: Priority sorting with Proximity (Closest First) as primary
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'proximity') {
      const distA = a.calculatedDistance ?? 99999;
      const distB = b.calculatedDistance ?? 99999;
      return distA - distB; // Closest first, farther later
    }
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price_low') return a.dailyRate - b.dailyRate;
    if (sortBy === 'price_high') return b.dailyRate - a.dailyRate;
    return b.totalRentals - a.totalRentals; // featured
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
      {/* Hero Location / Proximity Status Header */}
      <div className="bg-gradient-to-r from-[#0A1D37] via-[#102a4e] to-[#0A1D37] rounded-2xl p-4 sm:p-6 text-white shadow-ambient-md border border-[#0A1D37]/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#C5A059]/20 border border-[#C5A059]/40 flex items-center justify-center shrink-0 text-[#C5A059]">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-headline font-bold text-lg sm:text-xl text-white">
                  Location-Aware Hardware Hub
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#B22222] text-white">
                  <Repeat className="w-3 h-3" />
                  Rent &amp; Buy
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  {userLocation.city ? `${userLocation.city}, ${userLocation.state}` : 'Pune, Maharashtra'}
                </span>
              </div>
              <p className="text-xs text-gray-300 mt-1 max-w-2xl">
                Showing hardware listed closest to you first. Choose to <strong>Rent</strong> with instant custody passes or <strong>Buy</strong> outright with direct lender calling &amp; bargaining.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onRequestGpsLocation}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all cursor-pointer shadow-sm"
              title="Detect precise GPS location"
            >
              <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Detect My Location</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0A1D37] text-white shadow-sm ring-2 ring-[#0A1D37]/30'
                  : 'bg-white text-[#44474d] hover:bg-[#f8f9fa] border border-[#E2E8F0]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#C5A059]' : 'text-[#75777e]'}`} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Filter & Sort Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#E2E8F0] shadow-sm text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#75777e] font-medium flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>

          {/* Deal & Status Selector */}
          <div className="flex rounded-lg bg-[#f8f9fa] p-0.5 border border-[#E2E8F0]">
            <button
              onClick={() => setDealTypeFilter('all')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                dealTypeFilter === 'all' ? 'bg-white text-[#0A1D37] shadow-xs' : 'text-[#75777e] hover:text-[#0A1D37]'
              }`}
            >
              All Hub Items ({items.length})
            </button>
            <button
              onClick={() => setDealTypeFilter('rent_only')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                dealTypeFilter === 'rent_only' ? 'bg-[#0A1D37] text-white shadow-xs' : 'text-[#75777e] hover:text-[#0A1D37]'
              }`}
            >
              Rent Only
            </button>
            <button
              onClick={() => setDealTypeFilter('buy_only')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                dealTypeFilter === 'buy_only' ? 'bg-[#B22222] text-white shadow-xs' : 'text-[#75777e] hover:text-[#0A1D37]'
              }`}
            >
              Buy Option
            </button>
            <button
              onClick={() => setDealTypeFilter('lab_grade')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                dealTypeFilter === 'lab_grade' ? 'bg-amber-100 text-amber-900 shadow-xs' : 'text-[#75777e] hover:text-[#0A1D37]'
              }`}
            >
              Lab Grade
            </button>
          </div>

          {/* Radius Filter */}
          <select
            value={locationRadiusFilter}
            onChange={(e) => setLocationRadiusFilter(e.target.value as any)}
            aria-label="Filter by distance radius"
            className="px-2.5 py-1 rounded-lg bg-[#f8f9fa] border border-[#E2E8F0] text-[#0A1D37] font-medium focus:outline-none focus:ring-1 focus:ring-[#0A1D37]"
          >
            <option value="all">Everywhere (All Cities)</option>
            <option value="same_city">Same City ({userLocation.city || 'Pune'})</option>
            <option value="within_50km">Within 50 km</option>
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="text-[#75777e] font-medium">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort hardware items"
            className="px-2.5 py-1 rounded-lg bg-[#f8f9fa] border border-[#E2E8F0] text-[#0A1D37] font-semibold focus:outline-none focus:ring-1 focus:ring-[#0A1D37]"
          >
            <option value="proximity">📍 Proximity (Nearest First)</option>
            <option value="featured">✨ Most Popular</option>
            <option value="rating">★ Highest Rating</option>
            <option value="price_low">₹ Rental: Low to High</option>
            <option value="price_high">₹ Rental: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid Display */}
      {sortedItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-[#E2E8F0] p-8">
          <Cpu className="w-12 h-12 text-[#75777e] mx-auto mb-3 opacity-40" />
          <h3 className="text-base font-bold text-[#0A1D37] mb-1">No Hardware Found</h3>
          <p className="text-xs text-[#75777e] max-w-sm mx-auto mb-4">
            No equipment matched your category, search, or distance criteria. Try choosing &quot;Everywhere&quot; in location filters or clearing your search.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setDealTypeFilter('all');
              setLocationRadiusFilter('all');
            }}
            className="px-4 py-2 bg-[#0A1D37] text-white rounded-xl text-xs font-semibold hover:bg-[#B22222] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {sortedItems.map((item) => {
            const distanceStr = formatDistance(item.calculatedDistance);
            const isLocalToUser = item.city?.toLowerCase() === (userLocation.city || 'pune').toLowerCase();

            return (
              <div
                key={item.id}
                id={`card-hardware-${item.id}`}
                className="group bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:shadow-ambient-md transition-all duration-200 flex flex-col justify-between"
              >
                {/* Top Image & Floating Badges */}
                <div className="relative h-48 sm:h-52 bg-slate-900 overflow-hidden">
                  <HardwareImage
                    src={item.images[0]}
                    alt={item.title}
                    category={item.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Top Status & Proximity Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {getStatusBadge(item.status)}
                      {item.isLabGrade && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/90 text-white backdrop-blur-xs">
                          <ShieldCheck className="w-3 h-3" />
                          Lab Tested
                        </span>
                      )}
                    </div>

                    {/* Distance Tag */}
                    {distanceStr && (
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs backdrop-blur-md ${
                        isLocalToUser 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-[#0A1D37]/90 text-white'
                      }`}>
                        <MapPin className="w-3 h-3 text-[#C5A059]" />
                        {distanceStr}
                      </span>
                    )}
                  </div>

                  {/* Buy / Rent Availability Tag */}
                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider">
                      {item.category.replace('_', ' ')}
                    </span>
                    {item.allowBuy && (
                      <span className="px-2 py-0.5 rounded bg-[#B22222] text-[10px] font-bold text-white shadow-xs">
                        Buy: ₹{item.buyPrice}
                      </span>
                    )}
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-bold text-[#0A1D37] shadow-xs">
                    <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category & Condition */}
                    <div className="flex items-center justify-between text-[11px] text-[#75777e] mb-1.5 font-medium">
                      <span className="capitalize">{item.department}</span>
                      <span className="text-[#0A1D37] font-semibold">{item.condition}</span>
                    </div>

                    {/* Title */}
                    <h3 
                      onClick={() => onSelectItem(item, 'rent')}
                      className="font-headline font-bold text-base text-[#0A1D37] line-clamp-1 group-hover:text-[#B22222] transition-colors mb-1.5 cursor-pointer"
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-[#44474d] line-clamp-2 mb-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Location Info with Distance */}
                    <div className="flex items-center justify-between p-2 bg-[#f8f9fa] rounded-xl mb-3 border border-[#E2E8F0]/70 text-xs">
                      <div className="flex items-center gap-1.5 text-[#0A1D37] truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#B22222] shrink-0" />
                        <span className="truncate font-medium">{item.area || item.location}</span>
                      </div>
                      <span className="text-[10px] font-bold text-[#75777e] shrink-0 ml-1">
                        {item.city}, {item.state}
                      </span>
                    </div>

                    {/* Owner, Department & Bargain tag */}
                    <div className="flex items-center justify-between p-2 bg-[#f8f9fa] rounded-xl mb-4 border border-[#E2E8F0]/60">
                      <div className="flex items-center gap-2 truncate">
                        <img
                          src={item.ownerAvatar}
                          alt={item.ownerName}
                          className="w-6 h-6 rounded-full object-cover ring-1 ring-[#C5A059]/50 shrink-0"
                        />
                        <div className="truncate text-left">
                          <p className="text-xs font-semibold text-[#0A1D37] truncate">{item.ownerName}</p>
                          <p className="text-[10px] text-[#75777e] truncate">{item.ownerDepartment}</p>
                        </div>
                      </div>

                      {item.allowBargain && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded text-[10px] font-semibold shrink-0">
                          <PhoneCall className="w-2.5 h-2.5 text-[#B22222]" />
                          Bargain
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Dual Pricing & Dual Action Buttons (Rent & Buy) */}
                  <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
                    {/* Price Breakdown Row */}
                    <div className="flex items-center justify-between">
                      {/* Rent Rate */}
                      <div>
                        <span className="text-[9px] text-[#75777e] uppercase tracking-wider block font-bold">Rent Rate</span>
                        <div className="flex items-baseline gap-0.5">
                          <span className="text-base sm:text-lg font-bold text-[#0A1D37] font-headline">
                            {item.dailyRate === 0 ? 'Free' : `₹${item.dailyRate}`}
                          </span>
                          {item.dailyRate > 0 && <span className="text-[10px] text-[#75777e]">/day</span>}
                        </div>
                      </div>

                      {/* Buy Price if available */}
                      {item.allowBuy && item.buyPrice && (
                        <div className="text-right">
                          <span className="text-[9px] text-[#75777e] uppercase tracking-wider block font-bold">Buy Price</span>
                          <div className="flex items-baseline justify-end gap-0.5">
                            <span className="text-base sm:text-lg font-bold text-[#B22222] font-headline">
                              ₹{item.buyPrice}
                            </span>
                            <span className="text-[10px] text-[#75777e]">Buy</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons: Rent & Buy */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Rent Button (Clean "Rent" text, no "Inspect & Rent") */}
                      <button
                        type="button"
                        id={`btn-rent-${item.id}`}
                        onClick={() => onSelectItem(item, 'rent')}
                        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold text-white bg-[#0A1D37] hover:bg-[#15345e] transition-all cursor-pointer shadow-sm active:scale-98"
                      >
                        <Repeat className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Rent</span>
                      </button>

                      {/* Buy Button */}
                      <button
                        type="button"
                        id={`btn-buy-${item.id}`}
                        onClick={() => onSelectItem(item, 'buy')}
                        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold text-white bg-[#B22222] hover:bg-[#8f1b1b] transition-all cursor-pointer shadow-sm active:scale-98"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Buy</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
