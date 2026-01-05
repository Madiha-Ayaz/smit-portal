import { getFirebaseFirestore } from '../lib/firebase';
import { doc, setDoc, getDoc, getDocs, collection, query, where, updateDoc, deleteDoc } from 'firebase/firestore';
import { generateStudentId } from '../utils/studentIdGenerator';

// Service for managing user profiles
export const profileService = {
  // Save user profile data
  saveProfile: async (userId, profileData) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const profileDoc = doc(db, 'users', userId);
      const timestamp = new Date().toISOString();

      await setDoc(profileDoc, {
        ...profileData,
        updatedAt: timestamp
      }, { merge: true });

      return { success: true, message: 'Profile updated successfully' };
    } catch (error) {
      console.error('Error saving profile:', error);
      throw error;
    }
  },

  // Get user profile data
  getProfile: async (userId) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const profileDoc = await getDoc(doc(db, 'users', userId));
      if (profileDoc.exists()) {
        return { ...profileDoc.data(), id: profileDoc.id };
      }
      return null;
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  }
};

// Service for managing student ID information
export const studentService = {
  // Save student registration data
  saveStudent: async (studentData) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      // Generate unique student ID if not provided
      const studentId = studentData.studentId || generateStudentId();
      const finalStudentData = {
        ...studentData,
        studentId,
        registrationDate: new Date().toISOString(),
        status: 'active'
      };

      const studentDoc = doc(db, 'students', studentId);
      await setDoc(studentDoc, finalStudentData);

      return {
        success: true,
        message: 'Student registered successfully',
        studentId: finalStudentData.studentId
      };
    } catch (error) {
      console.error('Error saving student:', error);
      throw error;
    }
  },

  // Get student data by ID
  getStudent: async (studentId) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const studentDoc = await getDoc(doc(db, 'students', studentId));
      if (studentDoc.exists()) {
        return { ...studentDoc.data(), id: studentDoc.id };
      }
      return null;
    } catch (error) {
      console.error('Error fetching student:', error);
      throw error;
    }
  },

  // Get all students
  getAllStudents: async () => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const studentsSnapshot = await getDocs(collection(db, 'students'));
      const students = [];
      studentsSnapshot.forEach((doc) => {
        students.push({ ...doc.data(), id: doc.id });
      });
      return students;
    } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
    }
  },

  // Update student data
  updateStudent: async (studentId, updateData) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const studentDoc = doc(db, 'students', studentId);
      await updateDoc(studentDoc, {
        ...updateData,
        updatedAt: new Date().toISOString()
      });

      return { success: true, message: 'Student updated successfully' };
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  },

  // Delete student
  deleteStudent: async (studentId) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const studentDoc = doc(db, 'students', studentId);
      await deleteDoc(studentDoc);

      return { success: true, message: 'Student deleted successfully' };
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  }
};

// Service for managing user's student registrations
export const userStudentService = {
  // Link a student to a user
  linkStudentToUser: async (userId, studentId) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const userStudentDoc = doc(db, 'userStudents', `${userId}_${studentId}`);
      await setDoc(userStudentDoc, {
        userId,
        studentId,
        linkedAt: new Date().toISOString()
      });

      return { success: true, message: 'Student linked to user successfully' };
    } catch (error) {
      console.error('Error linking student to user:', error);
      throw error;
    }
  },

  // Get all students linked to a user
  getUserStudents: async (userId) => {
    try {
      const db = getFirebaseFirestore();
      if (!db) {
        throw new Error('Firestore is not available');
      }

      const q = query(collection(db, 'userStudents'), where('userId', '==', userId));
      const userStudentsSnapshot = await getDocs(q);
      const userStudents = [];
      userStudentsSnapshot.forEach((doc) => {
        userStudents.push({ ...doc.data(), id: doc.id });
      });
      return userStudents;
    } catch (error) {
      console.error('Error fetching user students:', error);
      throw error;
    }
  }
};