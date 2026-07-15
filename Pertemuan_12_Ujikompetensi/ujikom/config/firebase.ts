// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBvGUivgWO24uVMlvaQuYZijG01ZRkxMmo",
  authDomain: "dbujikom-e3a0b.firebaseapp.com",
  projectId: "dbujikom-e3a0b",
  storageBucket: "dbujikom-e3a0b.firebasestorage.app",
  messagingSenderId: "123588414774",
  appId: "1:123588414774:web:73e80f8c24d438dd237797",
  measurementId: "G-RHG030DLD8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);