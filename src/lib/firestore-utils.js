import {
  getFirebaseFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc
} from './firebase.js';

/**
 * Add a document to a collection
 * @param {string} collectionName - Name of the collection
 * @param {object} data - Data to add to the document
 * @returns {Promise} - Promise that resolves with document reference
 */
export const addDocument = async (collectionName, data) => {
  const db = getFirebaseFirestore();
  if (!db) {
    console.error('Firestore is not available');
    return;
  }
  try {
    const docRef = await addDoc(collection(db, collectionName), data);
    console.log('Document written with ID: ', docRef.id);
    return docRef;
  } catch (error) {
    console.error('Error adding document: ', error);
    throw error;
  }
};

/**
 * Get all documents from a collection
 * @param {string} collectionName - Name of the collection
 * @returns {Promise} - Promise that resolves with array of documents
 */
export const getDocuments = async (collectionName) => {
  const db = getFirebaseFirestore();
  if (!db) {
    console.error('Firestore is not available');
    return [];
  }
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const documents = [];
    querySnapshot.forEach((doc) => {
      documents.push({ id: doc.id, ...doc.data() });
    });
    return documents;
  } catch (error) {
    console.error('Error getting documents: ', error);
    throw error;
  }
};

/**
 * Get a specific document by ID
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - ID of the document
 * @returns {Promise} - Promise that resolves with document data
 */
export const getDocument = async (collectionName, docId) => {
  const db = getFirebaseFirestore();
  if (!db) {
    console.error('Firestore is not available');
    return null;
  }
  try {
    const docSnap = await getDoc(doc(db, collectionName, docId));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log('No such document!');
      return null;
    }
  } catch (error) {
    console.error('Error getting document: ', error);
    throw error;
  }
};

/**
 * Set/Update a document by ID
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - ID of the document
 * @param {object} data - Data to update in the document
 * @returns {Promise} - Promise that resolves when document is updated
 */
export const setDocument = async (collectionName, docId, data) => {
  const db = getFirebaseFirestore();
  if (!db) {
    console.error('Firestore is not available');
    return;
  }
  try {
    const docRef = doc(db, collectionName, docId);
    await setDoc(docRef, data);
    console.log('Document updated successfully');
    return docRef;
  } catch (error) {
    console.error('Error updating document: ', error);
    throw error;
  }
};

/**
 * Update a document by ID
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - ID of the document
 * @param {object} data - Data to update in the document
 * @returns {Promise} - Promise that resolves when document is updated
 */
export const updateDocument = async (collectionName, docId, data) => {
  const db = getFirebaseFirestore();
  if (!db) {
    console.error('Firestore is not available');
    return;
  }
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, data);
    console.log('Document updated successfully');
    return docRef;
  } catch (error) {
    console.error('Error updating document: ', error);
    throw error;
  }
};

/**
 * Delete a document by ID
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - ID of the document
 * @returns {Promise} - Promise that resolves when document is deleted
 */
export const deleteDocument = async (collectionName, docId) => {
  const db = getFirebaseFirestore();
  if (!db) {
    console.error('Firestore is not available');
    return;
  }
  try {
    await deleteDoc(doc(db, collectionName, docId));
    console.log('Document deleted successfully');
  } catch (error) {
    console.error('Error deleting document: ', error);
    throw error;
  }
};