// Firebase SDK Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUAzeYmyy-qb68DSLtnc7_BapC4-MoMh4",
  authDomain: "soulyn-b472c.firebaseapp.com",
  projectId: "soulyn-b472c",
  storageBucket: "soulyn-b472c.firebasestorage.app",
  messagingSenderId: "924677003976",
  appId: "1:924677003976:web:2a2e1653ae367aa2ee63fd",
  measurementId: "G-T3P70JN9TP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export Services
export { auth, db, storage };