import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBKyAyXpe6pxWL6wyB_Cl59JbXY3lB5beo",
  authDomain: "metropne.firebaseapp.com",
  projectId: "metropne",
  storageBucket: "metropne.firebasestorage.app",
  messagingSenderId: "387598225310",
  appId: "1:387598225310:web:1b05df9cebe41f1347908f",
  measurementId: "G-QH5FYDZS01"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
