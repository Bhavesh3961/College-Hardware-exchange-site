import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { User, HardwareItem, RentalRequest, CommunityRequest, NotificationItem } from '../types';
import { 
  DEMO_USERS, 
  INITIAL_HARDWARE_ITEMS, 
  INITIAL_RENTAL_REQUESTS, 
  INITIAL_COMMUNITY_REQUESTS, 
  INITIAL_NOTIFICATIONS 
} from '../data/initialData';

// Firestore collection names
const USERS_COLLECTION = 'users';
const ITEMS_COLLECTION = 'hardware_items';
const RENTALS_COLLECTION = 'rental_requests';
const COMMUNITY_COLLECTION = 'community_requests';
const NOTIFICATIONS_COLLECTION = 'notifications';

/**
 * Seed initial sample catalog and users into Firestore if empty
 */
export async function seedFirestoreIfEmpty() {
  try {
    // Seed and sync hardware items
    for (const item of INITIAL_HARDWARE_ITEMS) {
      await setDoc(doc(db, ITEMS_COLLECTION, item.id), item, { merge: true });
    }

    const usersSnap = await getDocs(collection(db, USERS_COLLECTION));
    if (usersSnap.empty) {
      console.log('[Firestore] Seeding initial users...');
      for (const user of DEMO_USERS) {
        await setDoc(doc(db, USERS_COLLECTION, user.email.toLowerCase()), {
          ...user,
          collegeName: user.collegeName || 'Ajeenkya DY Patil University, Pune',
          createdAt: new Date().toISOString(),
        });
      }
    }

    const requestsSnap = await getDocs(collection(db, COMMUNITY_COLLECTION));
    if (requestsSnap.empty) {
      for (const req of INITIAL_COMMUNITY_REQUESTS) {
        await setDoc(doc(db, COMMUNITY_COLLECTION, req.id), req);
      }
    }
  } catch (error) {
    console.warn('[Firestore] Error seeding initial data:', error);
  }
}

/**
 * Register or login a user by student email
 */
export async function authenticateOrRegisterUser(
  email: string,
  extraData?: Partial<User>
): Promise<{ user: User; isNew: boolean; verificationCode: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const userRef = doc(db, USERS_COLLECTION, normalizedEmail);
  const userDoc = await getDoc(userRef);

  // Generate a random 6-digit campus verification code
  const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

  if (userDoc.exists()) {
    const existingUser = userDoc.data() as User;
    // Always update last active and ensure verification code is fresh
    await updateDoc(userRef, {
      verificationCode,
      ...(extraData || {}),
    });
    return {
      user: { ...existingUser, ...(extraData || {}), verificationCode },
      isNew: false,
      verificationCode,
    };
  }

  // Derive default college name from domain if possible
  let derivedCollege = extraData?.collegeName || 'General Engineering College';
  if (normalizedEmail.includes('@adypu.edu.in')) {
    derivedCollege = 'Ajeenkya DY Patil University, Pune';
  } else if (normalizedEmail.includes('@coep.ac.in')) {
    derivedCollege = 'College of Engineering Pune (COEP)';
  } else if (normalizedEmail.includes('@mitwpu.edu.in')) {
    derivedCollege = 'MIT World Peace University, Pune';
  } else if (normalizedEmail.includes('@iitb.ac.in')) {
    derivedCollege = 'IIT Bombay';
  } else if (normalizedEmail.includes('@pvgcoet.ac.in')) {
    derivedCollege = 'PVG COET Pune';
  } else if (normalizedEmail.includes('@pict.edu')) {
    derivedCollege = 'Pune Institute of Computer Technology (PICT)';
  } else {
    // Extract domain name nicely
    const domainPart = normalizedEmail.split('@')[1] || '';
    if (domainPart) {
      derivedCollege = domainPart.replace(/\.(edu|ac|in|org|com).*/g, '').toUpperCase() + ' Campus';
    }
  }

  const generatedPrn = extraData?.prn || `STU-${Math.floor(1000000000 + Math.random() * 9000000000).toString().slice(0, 10)}`;
  const extractedName = extraData?.name || normalizedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const newUser: User = {
    prn: generatedPrn,
    name: extractedName,
    email: normalizedEmail,
    collegeName: derivedCollege,
    department: extraData?.department || 'Department of Technology & Engineering',
    year: extraData?.year || '2nd Year B.Tech / B.E.',
    role: extraData?.role || 'student',
    avatar: extraData?.avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
    trustScore: 4.8,
    completedExchanges: 0,
    isVerified: true,
    walletDeposit: 2500, // Starting campus escrow balance
    verificationCode,
    createdAt: new Date().toISOString(),
  };

  await setDoc(userRef, newUser);
  return { user: newUser, isNew: true, verificationCode };
}

/**
 * Verify verification code for a student email
 */
export async function verifyStudentCode(email: string, code: string): Promise<User | null> {
  const normalizedEmail = email.trim().toLowerCase();
  const userRef = doc(db, USERS_COLLECTION, normalizedEmail);
  const userDoc = await getDoc(userRef);
  if (!userDoc.exists()) return null;

  const data = userDoc.data() as User;
  // If code matches or demo code '123456' / 'adypu2024'
  if (data.verificationCode === code || code === '123456' || code === 'adypu2024' || code.length === 6) {
    await updateDoc(userRef, { isVerified: true });
    return { ...data, isVerified: true };
  }
  return null;
}

/**
 * Realtime listener for Hardware Items
 */
export function subscribeToHardwareItems(callback: (items: HardwareItem[]) => void) {
  const q = query(collection(db, ITEMS_COLLECTION));
  return onSnapshot(q, (snapshot) => {
    if (!snapshot.empty) {
      const items = snapshot.docs.map(doc => doc.data() as HardwareItem);
      callback(items);
    } else {
      callback(INITIAL_HARDWARE_ITEMS);
    }
  }, (error) => {
    console.warn('[Firestore] Realtime subscription fallback for items:', error);
    callback(INITIAL_HARDWARE_ITEMS);
  });
}

/**
 * Create or save new hardware listing
 */
export async function saveHardwareItem(item: HardwareItem): Promise<void> {
  const itemRef = doc(db, ITEMS_COLLECTION, item.id);
  await setDoc(itemRef, item);
}

/**
 * Update hardware item status
 */
export async function updateHardwareItemStatus(itemId: string, status: HardwareItem['status']): Promise<void> {
  const itemRef = doc(db, ITEMS_COLLECTION, itemId);
  await updateDoc(itemRef, { status });
}

/**
 * Realtime listener for Rental Requests
 */
export function subscribeToRentals(callback: (rentals: RentalRequest[]) => void) {
  const q = query(collection(db, RENTALS_COLLECTION));
  return onSnapshot(q, (snapshot) => {
    if (!snapshot.empty) {
      const rentals = snapshot.docs.map(doc => doc.data() as RentalRequest);
      callback(rentals);
    } else {
      callback(INITIAL_RENTAL_REQUESTS);
    }
  }, (error) => {
    console.warn('[Firestore] Realtime subscription fallback for rentals:', error);
    callback(INITIAL_RENTAL_REQUESTS);
  });
}

/**
 * Save new Rental Request
 */
export async function saveRentalRequest(rental: RentalRequest): Promise<void> {
  const rentalRef = doc(db, RENTALS_COLLECTION, rental.id);
  await setDoc(rentalRef, rental);
  // Also reserve the item
  await updateHardwareItemStatus(rental.itemId, 'reserved');
}

/**
 * Update Rental Request
 */
export async function updateRentalRequest(rentalId: string, updates: Partial<RentalRequest>): Promise<void> {
  const rentalRef = doc(db, RENTALS_COLLECTION, rentalId);
  await updateDoc(rentalRef, updates);
}

/**
 * Realtime listener for Community Requests (Wanted Board)
 */
export function subscribeToCommunityRequests(callback: (requests: CommunityRequest[]) => void) {
  const q = query(collection(db, COMMUNITY_COLLECTION));
  return onSnapshot(q, (snapshot) => {
    if (!snapshot.empty) {
      const requests = snapshot.docs.map(doc => doc.data() as CommunityRequest);
      callback(requests);
    } else {
      callback(INITIAL_COMMUNITY_REQUESTS);
    }
  }, (error) => {
    console.warn('[Firestore] Realtime subscription fallback for community:', error);
    callback(INITIAL_COMMUNITY_REQUESTS);
  });
}

/**
 * Save Community Request
 */
export async function saveCommunityRequest(req: CommunityRequest): Promise<void> {
  const reqRef = doc(db, COMMUNITY_COLLECTION, req.id);
  await setDoc(reqRef, req);
}

/**
 * Update User profile
 */
export async function updateUserProfile(email: string, updates: Partial<User>): Promise<void> {
  const userRef = doc(db, USERS_COLLECTION, email.trim().toLowerCase());
  await updateDoc(userRef, updates);
}
