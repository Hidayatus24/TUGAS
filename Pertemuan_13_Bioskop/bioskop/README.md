import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCrkdBNOzE5TEKdSgpHGEKmd1N6zlb4Rwc",
  authDomain: "crudregister-14051.firebaseapp.com",
  projectId: "crudregister-14051",
  storageBucket: "crudregister-14051.firebasestorage.app",
  messagingSenderId: "407130816981",
  appId: "1:407130816981:web:29b2f6d42abe4cde993d5c",
  measurementId: "G-D65L5V9TBK"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

