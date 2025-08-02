import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔑  Replace the placeholder strings with your own Firebase project credentials
const firebaseConfig = {
  apiKey: "YAIzaSyAvToWxR849y-jW9xSULjcwaLbgWeAtr5o",
  authDomain: "onlineexamsystem-1ece7.firebaseapp.com",
  projectId: "onlineexamsystem-1ece7",
  storageBucket: "onlineexamsystem-1ece7.firebasestorage.app",
  messagingSenderId: "673633613194",
  appId: "1:673633613194:web:c81c73ce3eda09b0590473",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and Auth and export them
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };