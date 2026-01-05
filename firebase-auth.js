import {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from './firebase-config.js'; // Adjust the path to match your Firebase config file

/**
 * Sign up a new user with email and password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise} - Promise that resolves with user credentials or rejects with error
 */
export const signUp = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log('User signed up:', userCredential.user);
    return userCredential;
  } catch (error) {
    console.error('Sign up error:', error.message);
    throw error;
  }
};

/**
 * Sign in a user with email and password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise} - Promise that resolves with user credentials or rejects with error
 */
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('User signed in:', userCredential.user);
    return userCredential;
  } catch (error) {
    console.error('Sign in error:', error.message);
    throw error;
  }
};

/**
 * Sign out the current user
 * @returns {Promise} - Promise that resolves when sign out is complete
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
    console.log('User signed out');
  } catch (error) {
    console.error('Sign out error:', error.message);
    throw error;
  }
};

/**
 * Check current authentication state
 * @param {function} callback - Function to call with user object when auth state changes
 * @returns {function} - Function to unsubscribe from auth state changes
 */
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

/**
 * Get current user
 * @returns {object} - Current user object or null if not authenticated
 */
export const getCurrentUser = () => {
  return auth.currentUser;
};