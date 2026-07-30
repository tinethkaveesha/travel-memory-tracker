import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const isFirebaseConfigured = !!import.meta.env.VITE_FIREBASE_API_KEY;

const app = isFirebaseConfigured && !getApps().length
  ? initializeApp(firebaseConfig)
  : (getApps()[0] || null);

export const db = app ? getFirestore(app) : null;

export function checkFirebaseActive() {
  return !!db;
}

export async function fetchNotesFirebase() {
  if (!db) return null;
  try {
    const q = query(collection(db, 'notes'), orderBy('date', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error('Firebase fetch notes error:', err);
    return null;
  }
}

export async function insertNoteFirebase(note) {
  if (!db) return null;
  try {
    const docRef = await addDoc(collection(db, 'notes'), note);
    return { id: docRef.id, ...note };
  } catch (err) {
    console.error('Firebase insert note error:', err);
    return null;
  }
}

export async function deleteNoteFirebase(id) {
  if (!db) return false;
  try {
    await deleteDoc(doc(db, 'notes', id));
    return true;
  } catch (err) {
    console.error('Firebase delete note error:', err);
    return false;
  }
}
