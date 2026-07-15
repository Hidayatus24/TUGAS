// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDpw_JsCN4nkmpeD3qKmE7zc0axjeNGSDc",
  authDomain: "dbobat-6e14f.firebaseapp.com",
  projectId: "dbobat-6e14f",
  storageBucket: "dbobat-6e14f.firebasestorage.app",
  messagingSenderId: "984247509803",
  appId: "1:984247509803:web:4d9a883d453bde6e0f1b6e",
  measurementId: "G-WWSV5V192P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);