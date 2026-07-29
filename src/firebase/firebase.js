import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCQyrO_YVGL2F6d2aK96VwI7g_bb-piwc",
  authDomain: "geonica-55584.firebaseapp.com",
  projectId: "geonica-55584",
  storageBucket: "geonica-55584.firebasestorage.app",
  messagingSenderId: "136236814663",
  appId: "1:136236814663:web:d2248fadb01e0fd50abc62"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);