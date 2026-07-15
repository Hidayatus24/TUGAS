// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore }from "firebase/firestore";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDAH_R4wFg8wnvqO0auDIlAMEY6w6b_cBc",
  authDomain: "warung-53c01.firebaseapp.com",
  projectId: "warung-53c01",
  storageBucket: "warung-53c01.firebasestorage.app",
  messagingSenderId: "58014655998",
  appId: "1:58014655998:web:03989aabc96a013f69ccaf",
  measurementId: "G-X7W249LPHP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
