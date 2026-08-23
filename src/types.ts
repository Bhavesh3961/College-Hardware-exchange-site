export type UserRole = 'student' | 'faculty' | 'lab_incharge';

export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface UserLocation {
  lat: number;
  lng: number;
  city: string;
  state: string;
  label: string;
  isLiveGps?: boolean;
}

export interface User {
  prn: string; // PRN or Student/Faculty ID number
  name: string;
  email: string;
  phone?: string;
  collegeName?: string; // e.g. "COEP", "MIT-WPU", "IIT Bombay", "Pune University", "Rajasthan Tech University"
  department: string;
  year?: string;
  role: UserRole;
  avatar: string;
  trustScore: number;
  completedExchanges: number;
  isVerified: boolean;
  walletDeposit: number;
  verificationCode?: string;
  city?: string;
  coordinates?: GeoCoordinates;
  createdAt?: string;
}

export type HardwareCategory = 
  | 'all'
  | 'microcontrollers'
  | 'sensors'
  | 'actuators_motors'
  | 'lab_tools'
  | 'mechanical_fab';

export type ItemStatus = 'available' | 'on_rent' | 'maintenance' | 'reserved';
export type ItemCondition = 'Lab Mint (A+)' | 'Excellent' | 'Good' | 'Fair';

export interface HardwareItem {
  id: string;
  title: string;
  category: HardwareCategory;
  department: string;
  ownerPrn: string;
  ownerName: string;
  ownerRole: UserRole;
  ownerAvatar: string;
  ownerDepartment: string;
  location: string;
  city: string;
  state: string;
  area?: string;
  coordinates: GeoCoordinates;
  lenderPhone: string;
  whatsappNumber?: string;
  allowBargain?: boolean;
  minBargainRate?: number;
  dailyRate: number; // INR ₹ (0 = Free Campus Exchange)
  deposit: number; // INR ₹
  buyPrice?: number; // INR ₹ (Direct outright purchase price)
  allowBuy?: boolean; // Available for direct purchase/buying
  minBargainBuyPrice?: number; // Lowest price willing to negotiate for buy
  status: ItemStatus;
  condition: ItemCondition;
  isLabGrade: boolean;
  isFacultyVerified: boolean;
  description: string;
  specs: string[];
  includedAccessories: string[];
  images: string[];
  maxRentalDays: number;
  totalRentals: number;
  rating: number;
  returnDate?: string;
  serialNumber?: string;
  calculatedDistance?: number; // In km (calculated on the fly based on user's location)
}

export interface CustodyStep {
  step: string;
  timestamp: string;
  status: 'done' | 'current' | 'upcoming';
  description: string;
}

export interface RentalRequest {
  id: string;
  itemId: string;
  itemTitle: string;
  itemImage: string;
  category: HardwareCategory;
  transactionType?: 'rent' | 'buy'; // 'rent' or 'buy'
  renterPrn: string;
  renterName: string;
  renterEmail: string;
  renterDepartment: string;
  ownerPrn: string;
  ownerName: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalAmount: number;
  depositAmount: number;
  status: 'requested' | 'approved' | 'in_custody' | 'return_pending' | 'completed' | 'cancelled';
  pickupLocation: string;
  qrPassCode: string;
  custodyTimeline: CustodyStep[];
  purpose: string;
  inspectionPassed?: boolean;
}

export interface CommunityRequest {
  id: string;
  requesterPrn: string;
  requesterName: string;
  requesterDepartment: string;
  title: string;
  category: HardwareCategory;
  description: string;
  neededFrom: string;
  neededUntil: string;
  urgency: 'Standard' | 'Urgent (Review/Hackathon)' | 'Critical';
  budgetOffer: string; // e.g. "₹150/day" or "Free peer exchange + coffee"
  responsesCount: number;
  createdAt: string;
  status: 'open' | 'fulfilled';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'rental' | 'approval' | 'return_reminder' | 'system';
  read: boolean;
}
