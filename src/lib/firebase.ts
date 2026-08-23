import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from 'firebase/firestore';

export const firebaseConfig = {
  projectId: "quick-tempest-btvkm",
  appId: "1:532767300606:web:a1c7408d06f41237623eaf",
  apiKey: "AIzaSyCMazsQD7VctlqO8nRFy5TKVkVNR3uSl8s",
  authDomain: "quick-tempest-btvkm.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-adypuhardwareexc-bbeb6870-747d-4524-8ba2-31c5e35eacb0",
  storageBucket: "quick-tempest-btvkm.firebasestorage.app",
  messagingSenderId: "532767300606",
  measurementId: "",
  oAuthClientId: "532767300606-gvrv4i29r7adv1vac0mb5095lvc12opt.apps.googleusercontent.com",
  recaptchaSiteKey: ""
};

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firestore with robust caching and explicit databaseId from config
let db: ReturnType<typeof getFirestore>;
try {
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  }, firebaseConfig.firestoreDatabaseId || undefined);
} catch {
  // If already initialized, retrieve existing instance
  db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);
}

export { app, db };
