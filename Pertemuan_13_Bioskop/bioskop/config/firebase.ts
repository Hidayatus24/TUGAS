// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXqkpPsQFUXqg_dCzmKftq4gF2b5aiQBA",
  authDomain: "bioskop-df639.firebaseapp.com",
  projectId: "bioskop-df639",
  storageBucket: "bioskop-df639.firebasestorage.app",
  messagingSenderId: "544029612029",
  appId: "1:544029612029:web:14da6c1d5962513e62eb94",
  measurementId: "G-NJPFQFHJJG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);