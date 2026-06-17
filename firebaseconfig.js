import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDzSk1IflQOsFi8IsOeu2nv46bcq8K_WYM",
  authDomain: "intellibin-34ee1.firebaseapp.com",
  projectId: "intellibin-34ee1",
  storageBucket: "intellibin-34ee1.firebasestorage.app",
  messagingSenderId: "263093366714",
  appId: "1:263093366714:web:2918f5da5423c843f4b783",
};

const app = initializeApp(firebaseConfig);

// Firestore Database
export const db = getFirestore(app);