import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  PlusCircle, 
  Clock, 
  Grid, 
  MessageSquare, 
  Bell, 
  ShieldCheck, 
  LogOut, 
  User as UserIcon,
  Wallet,
  CheckCircle2,
  SlidersHorizontal,
  ChevronDown,
  MapPin,
  Navigation,
  Loader2,
  Check
} from 'lucide-react';
import { User, NotificationItem, UserLocation } from '../types';
import { RentHardwareLogo } from './RentHardwareLogo';
import { POPULAR_LOCATIONS } from '../utils/geoUtils';

interface NavbarProps {
  currentUser: User;
  activeTab: 'marketplace' | 'custody' | 'community';
  setActiveTab: (tab: 'marketplace' | 'custody' | 'community') => void;
  onOpenListHardware: () => void;
  onOpenUserProfile: () => void;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: NotificationItem[];
  onMarkNotificationsRead: () => void;
  activeRentalsCount: number;
  userLocation: UserLocation;
  onRequestGpsLocation: () => void;
  onSelectLocation: (loc: UserLocation) => void;
  isLocating: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeTab,
  setActiveTab,
  onOpenListHardware,
  onOpenUserProfile,
  onLogout,
  searchQuery,
  setSearchQuery,
  notifications,
  onMarkNotificationsRead,
  activeRentalsCount,
  userLocation,
  onRequestGpsLocation,
  onSelectLocation,
  isLocating,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Brand Logo & Title */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer select-none shrink-0"
            onClick={() => setActiveTab('marketplace')}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-1 flex items-center justify-center border border-[#E2E8F0] shadow-ambient overflow-hidden shrink-0">
              <RentHardwareLogo className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-headline font-extrabold text-base sm:text-xl text-[#0A1D37] tracking-tight">
                  Rent <span className="text-[#B22222]">Hardware</span>
                </span>
              </div>
              <p className="text-[11px] text-[#44474d] hidden sm:block truncate max-w-[210px] font-medium">
                Location-Aware Peer Hardware Exchange
              </p>
            </div>
          </div>

          {/* Location Access & Selector Pill */}
          <div className="relative shrink-0">
            <button
              id="btn-location-selector"
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                userLocation.isLiveGps
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                  : 'bg-[#f8f9fa] border-[#E2E8F0] text-[#0A1D37] hover:bg-[#edeeef]'
              }`}
              title="Change your location to find nearest equipment"
            >
              {isLocating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0A1D37]" />
              ) : (
                <MapPin className={`w-3.5 h-3.5 ${userLocation.isLiveGps ? 'text-emerald-600' : 'text-[#B22222]'}`} />
              )}
              <span className="max-w-[100px] sm:max-w-[150px] truncate text-left">
                {userLocation.city || 'Select Location'}
              </span>
              <ChevronDown className="w-3 h-3 text-[#75777e] opacity-70" />
            </button>

            {/* Location Selector Dropdown */}
            {showLocationDropdown && (
              <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-ambient-lg border border-[#E2E8F0] p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#B22222]" />
                    <span className="font-headline font-bold text-xs text-[#0A1D37]">Your Rental Location</span>
                  </div>
                  <span className="text-[10px] text-[#75777e]">Nearest results first</span>
                </div>

                {/* GPS Trigger Button */}
                <button
                  id="btn-gps-detect-dropdown"
                  onClick={() => {
                    setShowLocationDropdown(false);
                    onRequestGpsLocation();
                  }}
                  className="w-full my-2.5 flex items-center justify-center gap-2 p-2.5 bg-[#0A1D37] hover:bg-[#B22222] text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Use Live Device GPS Location</span>
                </button>

                <p className="text-[10px] uppercase font-bold tracking-wider text-[#75777e] px-1 mb-1">
                  Or Pick Your City / Hub:
                </p>

                <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                  {POPULAR_LOCATIONS.map((loc, i) => {
                    const isCurrent = userLocation.label === loc.label || (!userLocation.isLiveGps && userLocation.city === loc.city && userLocation.label.includes(loc.city));
                    return (
                      <button
                        key={i}
                        onClick={() => {
                          onSelectLocation(loc);
                          setShowLocationDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#0A1D37]/10 font-bold text-[#0A1D37]'
                            : 'text-[#44474d] hover:bg-[#f8f9fa]'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                          <span className="truncate">{loc.label}</span>
                        </div>
                        {isCurrent && <Check className="w-3.5 h-3.5 text-[#0A1D37] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Section: Nav Tabs + Actions + Profile */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            
            {/* Search Bar */}
            <div className="hidden xl:flex w-48 mr-1">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                  <Search className="w-3.5 h-3.5 text-[#75777e]" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search hardware..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#f8f9fa] border border-[#E2E8F0] rounded-xl text-[#191c1d] placeholder-[#75777e] focus:bg-white input-glow transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-2 flex items-center text-xs text-[#75777e] hover:text-[#0A1D37]"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-[#f3f4f5] p-1 rounded-xl border border-[#E2E8F0]">
              <button
                onClick={() => setActiveTab('marketplace')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'marketplace'
                    ? 'bg-white text-[#0A1D37] shadow-sm font-bold'
                    : 'text-[#44474d] hover:text-[#0A1D37]'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Catalog</span>
              </button>

              <button
                onClick={() => setActiveTab('custody')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all relative cursor-pointer ${
                  activeTab === 'custody'
                    ? 'bg-white text-[#0A1D37] shadow-sm font-bold'
                    : 'text-[#44474d] hover:text-[#0A1D37]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Custody Tracker</span>
                {activeRentalsCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#B22222] text-white text-[10px] flex items-center justify-center font-bold ml-1">
                    {activeRentalsCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('community')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'community'
                    ? 'bg-white text-[#0A1D37] shadow-sm font-bold'
                    : 'text-[#44474d] hover:text-[#0A1D37]'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Wanted Board</span>
              </button>
            </nav>

            {/* List Hardware Button */}
            <button
              id="btn-list-hardware"
              onClick={onOpenListHardware}
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#B22222] hover:bg-[#B22222]/90 shadow-sm transition-all active:scale-[0.98] cursor-pointer shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">List Hardware</span>
              <span className="sm:hidden">List</span>
            </button>

            {/* Notification Bell */}
            <div className="relative shrink-0">
              <button
                id="btn-notifications"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (!showNotifications) onMarkNotificationsRead();
                }}
                className="p-2 sm:p-2.5 rounded-xl border border-[#E2E8F0] bg-white text-[#44474d] hover:text-[#0A1D37] hover:bg-[#f3f4f5] transition-all relative cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B22222] rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-ambient-lg border border-[#E2E8F0] p-4 z-50 animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                    <h3 className="font-headline font-bold text-sm text-[#0A1D37]">Rental &amp; Campus Notifications</h3>
                    <span className="text-[11px] text-[#75777e]">{notifications.length} alerts</span>
                  </div>
                  <div className="divide-y divide-[#E2E8F0] max-h-72 overflow-y-auto mt-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-center py-4 text-[#75777e]">No notifications at this time.</p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="py-2.5 px-1 hover:bg-[#f8f9fa] rounded-lg transition-colors">
                          <div className="flex items-start gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#C5A059] mt-1.5 shrink-0" />
                            <div className="flex-1">
                              <p className="text-xs font-semibold text-[#0A1D37]">{n.title}</p>
                              <p className="text-[11px] text-[#44474d] mt-0.5">{n.message}</p>
                              <span className="text-[9px] text-[#75777e] mt-1 block">{n.time}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Pill */}
            <div className="relative shrink-0">
              <button
                id="btn-user-menu"
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#f8f9fa] transition-all cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover ring-1 ring-[#C5A059]/40 shrink-0"
                />
                <div className="text-left hidden sm:block">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-[#0A1D37] truncate max-w-[120px]">
                      {currentUser.name}
                    </span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  </div>
                  <span className="text-[10px] text-[#75777e] font-mono block">
                    PRN: {currentUser.prn}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#75777e] hidden sm:block" />
              </button>

              {/* User Dropdown */}
              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-ambient-lg border border-[#E2E8F0] p-3 z-50">
                  <div className="p-2 bg-[#f8f9fa] rounded-xl mb-2">
                    <p className="text-xs font-bold text-[#0A1D37]">{currentUser.name}</p>
                    <p className="text-[11px] text-[#44474d] truncate">{currentUser.email}</p>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#75777e] pt-1.5 border-t border-[#E2E8F0]">
                      <span>PRN: <strong className="text-[#0A1D37]">{currentUser.prn}</strong></span>
                      <span className="text-[#C5A059] font-bold">★ {currentUser.trustScore}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenUserProfile();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#0A1D37] hover:bg-[#f3f4f5] rounded-lg transition-colors text-left cursor-pointer"
                    >
                      <UserIcon className="w-4 h-4 text-[#0A1D37]" />
                      <span>PRN Trust Profile &amp; Wallet</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        setActiveTab('custody');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#0A1D37] hover:bg-[#f3f4f5] rounded-lg transition-colors text-left cursor-pointer"
                    >
                      <Clock className="w-4 h-4 text-[#0A1D37]" />
                      <span>My Active Rentals ({activeRentalsCount})</span>
                    </button>

                    <div className="pt-1 border-t border-[#E2E8F0]">
                      <button
                        onClick={() => {
                          setShowUserDropdown(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#B22222] hover:bg-red-50 rounded-lg transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out / Switch User</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-[#E2E8F0] gap-1">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg ${
              activeTab === 'marketplace' ? 'bg-[#0A1D37] text-white' : 'text-[#44474d]'
            }`}
          >
            Catalog
          </button>
          <button
            onClick={() => setActiveTab('custody')}
            className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg relative ${
              activeTab === 'custody' ? 'bg-[#0A1D37] text-white' : 'text-[#44474d]'
            }`}
          >
            Custody {activeRentalsCount > 0 && `(${activeRentalsCount})`}
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg ${
              activeTab === 'community' ? 'bg-[#0A1D37] text-white' : 'text-[#44474d]'
            }`}
          >
            Wanted Board
          </button>
        </div>
      </div>
    </header>
  );
};
