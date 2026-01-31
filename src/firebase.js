import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCLNRLePGnEo3ZiT-THb95oDMQgW1d72gI",
  authDomain: "resume-2f8c0.firebaseapp.com",
  projectId: "resume-2f8c0",
  storageBucket: "resume-2f8c0.firebasestorage.app",
  messagingSenderId: "419783143004",
  appId: "1:419783143004:web:fbb5ed83ee119d6e5f0099",
  measurementId: "G-M75J7MHV0C"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);