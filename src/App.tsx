import React, { useState } from 'react';
import { User, HardwareItem, HardwareCategory, RentalRequest, CommunityRequest, NotificationItem } from './types';
import { 
  DEMO_USERS, 
  INITIAL_HARDWARE_ITEMS, 
  INITIAL_RENTAL_REQUESTS, 
  INITIAL_COMMUNITY_REQUESTS, 
  INITIAL_NOTIFICATIONS 
} from './data/initialData';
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
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'marketplace' | 'custody' | 'community'>('marketplace');
  const [hardwareItems, setHardwareItems] = useState<HardwareItem[]>(INITIAL_HARDWARE_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<HardwareCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals & Active selections
  const [selectedItemForDetail, setSelectedItemForDetail] = useState<HardwareItem | null>(null);
  const [selectedRentalForQR, setSelectedRentalForQR] = useState<RentalRequest | null>(null);
  const [rentalRequests, setRentalRequests] = useState<RentalRequest[]>(INITIAL_RENTAL_REQUESTS);
  const [communityRequests, setCommunityRequests] = useState<CommunityRequest[]>(INITIAL_COMMUNITY_REQUESTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [showListModal, setShowListModal] = useState<boolean>(false);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);

  // Active rentals count for current user
  const userRentals = currentUser 
    ? rentalRequests.filter((r) => r.renterPrn === currentUser.prn || r.ownerPrn === currentUser.prn)
    : [];

  const activeRentalsCount = userRentals.filter((r) => r.status === 'in_custody' || r.status === 'approved').length;

  // Handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('marketplace');
  };

  const handleBookRental = (newRental: RentalRequest) => {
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

  const handleCompleteReturn = (rentalId: string) => {
    const target = rentalRequests.find((r) => r.id === rentalId);
    if (!target) return;

    setRentalRequests((prev) =>
      prev.map((r) =>
        r.id === rentalId
          ? {
              ...r,
              status: 'completed',
              custodyTimeline: [
                ...r.custodyTimeline,
                {
                  step: 'Lab Physical Return Verified',
                  timestamp: 'Just Now',
                  status: 'done',
                  description: `Checked in at ${r.pickupLocation}. ₹${r.depositAmount} security deposit released to wallet.`
                }
              ]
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
      setCurrentUser({
        ...currentUser,
        completedExchanges: currentUser.completedExchanges + 1,
        walletDeposit: currentUser.walletDeposit + target.depositAmount,
      });
    }

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Return Verified & Deposit Released',
      message: `Hardware return for ${target.itemTitle} was approved. ₹${target.depositAmount} refunded to your campus escrow balance.`,
      time: 'Just now',
      type: 'approval',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleRequestExtension = (rentalId: string) => {
    setRentalRequests((prev) =>
      prev.map((r) => {
        if (r.id === rentalId) {
          const newEnd = new Date(r.endDate);
          newEnd.setDate(newEnd.getDate() + 2);
          const newEndStr = newEnd.toISOString().split('T')[0];
          return {
            ...r,
            endDate: newEndStr,
            totalDays: r.totalDays + 2,
            custodyTimeline: [
              ...r.custodyTimeline,
              {
                step: '2-Day Extension Approved',
                timestamp: 'Just Now',
                status: 'done',
                description: `Extended loan until ${newEndStr} by Lab / Peer agreement.`
              }
            ]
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

  const handleSimulateScan = (rentalId: string) => {
    setRentalRequests((prev) =>
      prev.map((r) => {
        if (r.id === rentalId) {
          const nextStatus = r.status === 'approved' ? 'in_custody' : 'completed';
          return {
            ...r,
            status: nextStatus,
            custodyTimeline: r.custodyTimeline.map((step) =>
              step.status === 'current' ? { ...step, status: 'done' } : step
            )
          };
        }
        return r;
      })
    );

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'QR Handover Scan Confirmed',
      message: 'Physical custody verified by campus scan terminal.',
      time: 'Just now',
      type: 'system',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handlePostCommunityRequest = (newReq: CommunityRequest) => {
    setCommunityRequests([newReq, ...communityRequests]);
  };

  const handleOfferHardware = (requestId: string) => {
    setCommunityRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, responsesCount: r.responsesCount + 1 } : r
      )
    );
    alert('Thank you! Your peer offer and PRN contact have been notified to the student requester.');
  };

  const handleAddHardware = (newItem: HardwareItem) => {
    setHardwareItems([newItem, ...hardwareItems]);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Hardware Listed on Campus Catalog',
      message: `${newItem.title} is now visible to all ADYPU students and labs.`,
      time: 'Just now',
      type: 'system',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleAddDeposit = (amt: number) => {
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        walletDeposit: currentUser.walletDeposit + amt,
      });
    }
  };

  const handleMarkNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // If not logged in, display the pixel-perfect Login Screen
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
      {/* Top Navbar */}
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
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'marketplace' && (
          <HardwareGrid
            items={hardwareItems}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectItem={(item) => setSelectedItemForDetail(item)}
            searchQuery={searchQuery}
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

      {/* Hardware Detail Modal */}
      {selectedItemForDetail && (
        <HardwareDetailModal
          item={selectedItemForDetail}
          currentUser={currentUser}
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
          <p>© {new Date().getFullYear()} ADYPU Hardware Exchange • Ajeenkya DY Patil University, Pune</p>
          <div className="flex items-center gap-4 text-[#44474d]">
            <span>FabLabs &amp; Innovation Centers</span>
            <span>•</span>
            <span>Zero Damage Protocol</span>
            <span>•</span>
            <span>PRN Verified Escrow</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
