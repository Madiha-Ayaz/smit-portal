// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getFirebaseAuth,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from '../lib/firebase';
import { getGoogleProvider } from '../lib/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get auth instance
  const auth = getFirebaseAuth();

  // Sign up with email and password
  const signup = (email, password) => {
    if (!auth) {
      throw new Error('Firebase Auth is not initialized');
    }
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Login with email and password
  const login = (email, password) => {
    if (!auth) {
      throw new Error('Firebase Auth is not initialized');
    }
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Login with Google
  const loginWithGoogle = () => {
    if (!auth) {
      throw new Error('Firebase Auth is not initialized');
    }
    const googleProvider = getGoogleProvider();
    return signInWithPopup(auth, googleProvider);
  };

  // Logout
  const logout = () => {
    if (!auth) {
      throw new Error('Firebase Auth is not initialized');
    }
    return signOut(auth);
  };

  // Reset password
  const resetPassword = (email) => {
    if (!auth) {
      throw new Error('Firebase Auth is not initialized');
    }
    return sendPasswordResetEmail(auth, email);
  };

  // Update email
  const updateEmail = (email) => {
    // This would require additional implementation
  };

  // Update password
  const updatePassword = (password) => {
    // This would require additional implementation
  };

  useEffect(() => {
    if (!auth) {
      console.error('Firebase Auth is not initialized');
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, [auth]);

  const value = {
    currentUser,
    login,
    signup,
    logout,
    resetPassword,
    updateEmail,
    updatePassword,
    loginWithGoogle
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};