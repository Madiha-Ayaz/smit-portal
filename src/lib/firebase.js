// src/lib/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, doc, getDoc, setDoc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Load Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

let app;
let auth;
let db;
let analytics;
let googleProvider;

try {
  // Initialize Firebase
  app = initializeApp(firebaseConfig);

  // Check if Firestore is available before initializing
  if (app) {
    try {
      db = getFirestore(app);

      // Enable offline persistence if available
      import('firebase/firestore').then(({ enableIndexedDbPersistence }) => {
        enableIndexedDbPersistence(db).catch(err => {
          if (err.code === 'failed-precondition') {
            // Multiple tabs open, persistence can only be enabled in one tab
            console.warn('Firestore persistence disabled: Multiple tabs open');
          } else if (err.code === 'unimplemented') {
            // The current browser doesn't support this feature
            console.warn('Firestore persistence not supported by this browser');
          }
        });
      }).catch(err => {
        console.warn('Could not enable Firestore persistence:', err);
      });
    } catch (firestoreError) {
      console.error('Firestore initialization error:', firestoreError);
      console.warn('Firestore is not available. Some features may be limited.');
    }
  }

  // Initialize Firebase Authentication and get a reference to the service
  if (app) {
    try {
      auth = getAuth(app);
      googleProvider = new GoogleAuthProvider();

      // Optional: Configure Google provider
      googleProvider.setCustomParameters({
        prompt: 'select_account' // Forces the user to select an account
      });
    } catch (authError) {
      console.error('Auth initialization error:', authError);
      console.warn('Auth is not available. Authentication features will not work.');
    }
  }

  // Initialize Analytics with environment check
  if (app) {
    isSupported().then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      } else {
        console.warn('Firebase Analytics is not supported in this environment');
      }
    }).catch(() => {
      console.warn('Firebase Analytics is not supported in this environment');
    });
  }
} catch (error) {
  console.error('Firebase initialization error:', error);
}

// Export functions to get services when needed
export const getFirebaseApp = () => app;
export const getFirebaseAuth = () => auth;
export const getFirebaseFirestore = () => db;
export const getFirebaseAnalytics = () => analytics;
export const getGoogleProvider = () => googleProvider;

// Export the initialized services for use in other files with fallbacks
export {
  // Use conditional export to handle undefined services
  auth as auth,
  // Auth functions
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  // Firestore functions - export as functions to be called when needed
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where
};

// Export a utility function to check if Firebase is properly initialized
export const isFirebaseInitialized = () => {
  return app && auth; // Require app and auth, but not necessarily db
};

// Export a utility function to check if Firestore is available
export const isFirestoreAvailable = () => {
  return app && db;
};