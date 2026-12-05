
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbdO6vxiuIcvdqmZmOcVngMaSBN0nRG9c",
  authDomain: "campusconnect-e11d7.firebaseapp.com",
  projectId: "campusconnect-e11d7",
  storageBucket: "campusconnect-e11d7.firebasestorage.app",
  messagingSenderId: "20766527832",
  appId: "1:20766527832:web:24cf4b0de1f1298e2d952d",
  measurementId: "G-9J28J1SMW6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
