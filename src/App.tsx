import React, { useState, useEffect, useMemo } from 'react';
import { User, HardwareItem, HardwareCategory, RentalRequest, CommunityRequest, NotificationItem, UserLocation } from './types';
import { 
  DEMO_USERS, 
  INITIAL_HARDWARE_ITEMS, 
  INITIAL_RENTAL_REQUESTS, 
  INITIAL_COMMUNITY_REQUESTS, 
  INITIAL_NOTIFICATIONS 
} from './data/initialData';
import { 
  seedFirestoreIfEmpty,
  subscribeToHardwareItems,
  saveHardwareItem,
  subscribeToRentals,
  saveRentalRequest,
  updateRentalRequest,
  updateHardwareItemStatus,
  subscribeToCommunityRequests,
  saveCommunityRequest,
  updateUserProfile
} from './lib/firestoreService';
import { 
  DEFAULT_LOCATION, 
  POPULAR_LOCATIONS, 
  requestBrowserGeolocation, 
  attachDistancesToItems 
} from './utils/geoUtils';
import { LoginScreen } from './components/LoginScreen';
import { Navbar } from './components/Navbar';
import { HardwareGrid } from './components/HardwareGrid';
import { HardwareDetailModal } from './components/HardwareDetailModal';
import { CustodyTimelineTracker } from './components/CustodyTimelineTracker';
import { CommunityBoard } from './components/CommunityBoard';
import { HandoverQRModal } from './components/HandoverQRModal';
import { ListHardwareModal } from './components/ListHardwareModal';
import { UserProfileModal } from './components/UserProfileModal';
import { RegisterModal } from './components/RegisterModal';

export default function App() {
  // App state
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    // Restore session from localStorage if present
    const saved = localStorage.getItem('rent_hardware_user') || localStorage.getItem('hardware_rent_site_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  // User location state for proximity search
  const [userLocation, setUserLocation] = useState<UserLocation>(() => {
    const savedLoc = localStorage.getItem('rent_hardware_location');
    if (savedLoc) {
      try {
        return JSON.parse(savedLoc);
      } catch {
        return DEFAULT_LOCATION;
      }
    }
    return DEFAULT_LOCATION;
  });

  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'marketplace' | 'custody' | 'community'>('marketplace');
  const [hardwareItems, setHardwareItems] = useState<HardwareItem[]>(INITIAL_HARDWARE_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<HardwareCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals & Active selections
  const [selectedItemForDetail, setSelectedItemForDetail] = useState<HardwareItem | null>(null);
  const [detailModalInitialMode, setDetailModalInitialMode] = useState<'rent' | 'buy'>('rent');
  const [selectedRentalForQR, setSelectedRentalForQR] = useState<RentalRequest | null>(null);
  const [rentalRequests, setRentalRequests] = useState<RentalRequest[]>(INITIAL_RENTAL_REQUESTS);
  const [communityRequests, setCommunityRequests] = useState<CommunityRequest[]>(INITIAL_COMMUNITY_REQUESTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [showListModal, setShowListModal] = useState<boolean>(false);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);

  // Initialize Firestore and subscribe to realtime data
  useEffect(() => {
    // Seed initial items if collection is empty
    seedFirestoreIfEmpty();

    // Subscribe to realtime hardware items
    const unsubItems = subscribeToHardwareItems((items) => {
      if (items && items.length > 0) {
        setHardwareItems(items);
      }
    });

    // Subscribe to realtime rental requests
    const unsubRentals = subscribeToRentals((rentals) => {
      if (rentals && rentals.length > 0) {
        setRentalRequests(rentals);
      }
    });

    // Subscribe to realtime community requests
    const unsubCommunity = subscribeToCommunityRequests((requests) => {
      if (requests && requests.length > 0) {
        setCommunityRequests(requests);
      }
    });

    return () => {
      unsubItems();
      unsubRentals();
      unsubCommunity();
    };
  }, []);

  // Request browser GPS location on initial load if not previously chosen
  useEffect(() => {
    const hasPrompted = sessionStorage.getItem('rent_hardware_gps_prompted');
    if (!hasPrompted && navigator.geolocation) {
      sessionStorage.setItem('rent_hardware_gps_prompted', 'true');
      handleRequestGpsLocation();
    }
  }, []);

  // Save active user session & location
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('rent_hardware_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('rent_hardware_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (userLocation) {
      localStorage.setItem('rent_hardware_location', JSON.stringify(userLocation));
    }
  }, [userLocation]);

  // Request live device GPS
  const handleRequestGpsLocation = async () => {
    setIsLocating(true);
    try {
      const loc = await requestBrowserGeolocation();
      setUserLocation(loc);
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Location Updated',
        message: `Current location set to ${loc.label}. Proximity search enabled.`,
        time: 'Just now',
        type: 'system',
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    } catch (err) {
      console.warn('GPS location request declined or timed out, keeping selected location.');
    } finally {
      setIsLocating(false);
    }
  };

  const handleSelectLocation = (loc: UserLocation) => {
    setUserLocation(loc);
  };

  // Compute items with distance attached
  const itemsWithDistance = useMemo(() => {
    return attachDistancesToItems(hardwareItems, userLocation);
  }, [hardwareItems, userLocation]);

  // Active rentals count for current user
  const userRentals = currentUser 
    ? rentalRequests.filter((r) => r.renterPrn === currentUser.prn || r.renterEmail === currentUser.email || r.ownerPrn === currentUser.prn)
    : [];

  const activeRentalsCount = userRentals.filter((r) => r.status === 'in_custody' || r.status === 'approved').length;

  // Handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.city) {
      const matched = POPULAR_LOCATIONS.find((l) => l.city.toLowerCase() === user.city?.toLowerCase());
      if (matched) {
        setUserLocation(matched);
      }
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('marketplace');
  };

  const handleBookRental = async (newRental: RentalRequest) => {
    // Save to Firestore
    try {
      await saveRentalRequest(newRental);
    } catch (err) {
      console.warn('Firestore save error:', err);
    }

    setRentalRequests([newRental, ...rentalRequests]);
    
    // Update the item status in catalog
    setHardwareItems((prev) =>
      prev.map((item) =>
        item.id === newRental.itemId
          ? { ...item, status: 'reserved' }
          : item
      )
    );

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Rental Booking Confirmed',
      message: `Pass #${newRental.qrPassCode.slice(-6)} created for ${newRental.itemTitle}. Ready for pickup at ${newRental.pickupLocation}.`,
      time: 'Just now',
      type: 'rental',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleCompleteReturn = async (rentalId: string) => {
    const target = rentalRequests.find((r) => r.id === rentalId);
    if (!target) return;

    const newTimelineStep = {
      step: 'Physical Return Verified',
      timestamp: 'Just Now',
      status: 'done' as const,
      description: `Checked in at ${target.pickupLocation}. ₹${target.depositAmount} security deposit released to wallet.`
    };

    const updatedTimeline = [...target.custodyTimeline, newTimelineStep];

    try {
      await updateRentalRequest(rentalId, {
        status: 'completed',
        custodyTimeline: updatedTimeline,
      });
      await updateHardwareItemStatus(target.itemId, 'available');
    } catch (err) {
      console.warn('Firestore return update error:', err);
    }

    setRentalRequests((prev) =>
      prev.map((r) =>
        r.id === rentalId
          ? {
              ...r,
              status: 'completed',
              custodyTimeline: updatedTimeline,
            }
          : r
      )
    );

    // Restore item in catalog
    setHardwareItems((prev) =>
      prev.map((item) =>
        item.id === target.itemId ? { ...item, status: 'available' } : item
      )
    );

    // Release deposit in user wallet
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        completedExchanges: currentUser.completedExchanges + 1,
        walletDeposit: currentUser.walletDeposit + target.depositAmount,
      };
      setCurrentUser(updatedUser);
      updateUserProfile(currentUser.email, {
        completedExchanges: updatedUser.completedExchanges,
        walletDeposit: updatedUser.walletDeposit,
      }).catch(console.warn);
    }

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Return Verified & Deposit Released',
      message: `Hardware return for ${target.itemTitle} was approved. ₹${target.depositAmount} refunded to your escrow balance.`,
      time: 'Just now',
      type: 'approval',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleRequestExtension = async (rentalId: string) => {
    const target = rentalRequests.find((r) => r.id === rentalId);
    if (!target) return;

    const newEnd = new Date(target.endDate);
    newEnd.setDate(newEnd.getDate() + 2);
    const newEndStr = newEnd.toISOString().split('T')[0];
    const newTimeline = [
      ...target.custodyTimeline,
      {
        step: '2-Day Extension Approved',
        timestamp: 'Just Now',
        status: 'done' as const,
        description: `Extended loan until ${newEndStr} by Lender agreement.`
      }
    ];

    try {
      await updateRentalRequest(rentalId, {
        endDate: newEndStr,
        totalDays: target.totalDays + 2,
        custodyTimeline: newTimeline,
      });
    } catch (err) {
      console.warn('Extension update error:', err);
    }

    setRentalRequests((prev) =>
      prev.map((r) => {
        if (r.id === rentalId) {
          return {
            ...r,
            endDate: newEndStr,
            totalDays: r.totalDays + 2,
            custodyTimeline: newTimeline,
          };
        }
        return r;
      })
    );

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Rental Extension Approved',
      message: 'Your loan was extended by 2 additional calendar days.',
      time: 'Just now',
      type: 'system',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleSimulateScan = async (rentalId: string) => {
    const target = rentalRequests.find((r) => r.id === rentalId);
    if (!target) return;

    const nextStatus = target.status === 'approved' ? 'in_custody' : 'completed';
    const updatedTimeline = target.custodyTimeline.map((step) =>
      step.status === 'current' ? { ...step, status: 'done' as const } : step
    );

    try {
      await updateRentalRequest(rentalId, {
        status: nextStatus,
        custodyTimeline: updatedTimeline,
      });
    } catch (err) {
      console.warn('Scan update error:', err);
    }

    setRentalRequests((prev) =>
      prev.map((r) => {
        if (r.id === rentalId) {
          return {
            ...r,
            status: nextStatus,
            custodyTimeline: updatedTimeline,
          };
        }
        return r;
      })
    );

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'QR Handover Scan Confirmed',
      message: 'Physical custody verified by handover scan.',
      time: 'Just now',
      type: 'system',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handlePostCommunityRequest = async (newReq: CommunityRequest) => {
    try {
      await saveCommunityRequest(newReq);
    } catch (err) {
      console.warn('Community post error:', err);
    }
    setCommunityRequests([newReq, ...communityRequests]);
  };

  const handleOfferHardware = (requestId: string) => {
    setCommunityRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, responsesCount: r.responsesCount + 1 } : r
      )
    );
    alert('Thank you! Your peer offer and contact have been notified to the requester.');
  };

  const handleAddHardware = async (newItem: HardwareItem) => {
    try {
      await saveHardwareItem(newItem);
    } catch (err) {
      console.warn('Add hardware error:', err);
    }

    setHardwareItems([newItem, ...hardwareItems]);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Hardware Listed on Rent Hardware',
      message: `${newItem.title} is now visible to nearby students and makers.`,
      time: 'Just now',
      type: 'system',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleAddDeposit = (amt: number) => {
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        walletDeposit: currentUser.walletDeposit + amt,
      };
      setCurrentUser(updatedUser);
      updateUserProfile(currentUser.email, {
        walletDeposit: updatedUser.walletDeposit,
      }).catch(console.warn);
    }
  };

  const handleMarkNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // If not logged in, display the Public Login Screen
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
        <LoginScreen
          onLogin={handleLogin}
          onOpenRegister={() => setShowRegisterModal(true)}
        />
        {showRegisterModal && (
          <RegisterModal
            onClose={() => setShowRegisterModal(false)}
            onRegisterSuccess={(newUser) => {
              setShowRegisterModal(false);
              handleLogin(newUser);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      {/* Top Navbar with Location Selector */}
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenListHardware={() => setShowListModal(true)}
        onOpenUserProfile={() => setShowProfileModal(true)}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        notifications={notifications}
        onMarkNotificationsRead={handleMarkNotificationsRead}
        activeRentalsCount={activeRentalsCount}
        userLocation={userLocation}
        onRequestGpsLocation={handleRequestGpsLocation}
        onSelectLocation={handleSelectLocation}
        isLocating={isLocating}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'marketplace' && (
          <HardwareGrid
            items={itemsWithDistance}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectItem={(item, mode = 'rent') => {
              setSelectedItemForDetail(item);
              setDetailModalInitialMode(mode);
            }}
            searchQuery={searchQuery}
            userLocation={userLocation}
            onRequestGpsLocation={handleRequestGpsLocation}
          />
        )}

        {activeTab === 'custody' && (
          <CustodyTimelineTracker
            rentals={userRentals}
            currentUser={currentUser}
            onOpenQRModal={(r) => setSelectedRentalForQR(r)}
            onCompleteReturn={handleCompleteReturn}
            onRequestExtension={handleRequestExtension}
          />
        )}

        {activeTab === 'community' && (
          <CommunityBoard
            requests={communityRequests}
            currentUser={currentUser}
            onPostRequest={handlePostCommunityRequest}
            onOfferHardware={handleOfferHardware}
          />
        )}
      </main>

      {/* Hardware Detail Modal with Direct Lender Calling & Bargaining */}
      {selectedItemForDetail && (
        <HardwareDetailModal
          item={selectedItemForDetail}
          currentUser={currentUser}
          userLocation={userLocation}
          initialMode={detailModalInitialMode}
          onClose={() => setSelectedItemForDetail(null)}
          onBookRental={(rental) => {
            handleBookRental(rental);
            setActiveTab('custody');
          }}
        />
      )}

      {/* QR Handover Modal */}
      {selectedRentalForQR && (
        <HandoverQRModal
          rental={selectedRentalForQR}
          onClose={() => setSelectedRentalForQR(null)}
          onSimulateScan={handleSimulateScan}
        />
      )}

      {/* List Hardware Modal */}
      {showListModal && (
        <ListHardwareModal
          currentUser={currentUser}
          onClose={() => setShowListModal(false)}
          onAddHardware={handleAddHardware}
        />
      )}

      {/* User Profile Modal */}
      {showProfileModal && (
        <UserProfileModal
          user={currentUser}
          onClose={() => setShowProfileModal(false)}
          rentals={userRentals}
          onAddDeposit={handleAddDeposit}
        />
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <RegisterModal
          onClose={() => setShowRegisterModal(false)}
          onRegisterSuccess={(newUser) => {
            setShowRegisterModal(false);
            handleLogin(newUser);
          }}
        />
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-[#E2E8F0] bg-white py-6 text-center text-xs text-[#75777e]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Rent Hardware • Location-Aware Peer Hardware Exchange</p>
          <div className="flex items-center gap-4 text-[#44474d]">
            <span>Proximity Distance Engine</span>
            <span>•</span>
            <span>Direct Lender Calling</span>
            <span>•</span>
            <span>Cloud Firestore Sync</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
