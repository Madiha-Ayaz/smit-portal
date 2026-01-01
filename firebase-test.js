// Example usage of Firebase Authentication and Firestore
import { auth, getCurrentUser } from './firebase-config.js';
import { signUp, signIn, signOutUser, onAuthStateChange } from './firebase-auth.js';
import { addDocument, getDocuments, getDocument, updateDocument, deleteDocument } from './firebase-firestore.js';

// Example usage
const testFirebase = async () => {
  console.log('Testing Firebase setup...');

  // Check current user
  const currentUser = getCurrentUser();
  console.log('Current user:', currentUser);

  // Set up auth state listener
  const unsubscribe = onAuthStateChange((user) => {
    if (user) {
      console.log('User is signed in:', user.uid);
    } else {
      console.log('User is signed out');
    }
  });

  // Example: Sign up a new user (uncomment to test)
  /*
  try {
    const userCredential = await signUp('test@example.com', 'password123');
    console.log('Signed up user:', userCredential.user.email);
  } catch (error) {
    console.error('Sign up failed:', error.message);
  }
  */

  // Example: Sign in existing user (uncomment to test)
  /*
  try {
    const userCredential = await signIn('test@example.com', 'password123');
    console.log('Signed in user:', userCredential.user.email);
  } catch (error) {
    console.error('Sign in failed:', error.message);
  }
  */

  // Example: Add data to Firestore (uncomment to test)
  /*
  try {
    await addDocument('users', {
      name: 'John Doe',
      email: 'john@example.com',
      createdAt: new Date()
    });
    console.log('Document added to Firestore');
  } catch (error) {
    console.error('Failed to add document:', error.message);
  }
  */

  // Example: Get all documents from a collection (uncomment to test)
  /*
  try {
    const users = await getDocuments('users');
    console.log('Retrieved users:', users);
  } catch (error) {
    console.error('Failed to get documents:', error.message);
  }
  */

  // Example: Sign out user (uncomment to test)
  /*
  try {
    await signOutUser();
    console.log('User signed out');
  } catch (error) {
    console.error('Sign out failed:', error.message);
  }
  */

  // Remember to unsubscribe when done
  // unsubscribe();
};

// Run the test
testFirebase().catch(console.error);