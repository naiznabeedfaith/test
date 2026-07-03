import { db } from "../firebase.js";

import {
  addDoc,
  collection
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

async function loadDashboard() {

  // Count Users
  const usersSnapshot = await getDocs(collection(db, "users"));
  document.getElementById("userCount").textContent = usersSnapshot.size;

  // Count Products
  const productsSnapshot = await getDocs(collection(db, "products"));
  document.getElementById("productCount").textContent = productsSnapshot.size;

  // Count Orders
  const ordersSnapshot = await getDocs(collection(db, "orders"));
  document.getElementById("orderCount").textContent = ordersSnapshot.size;
}

loadDashboard();