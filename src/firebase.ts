import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDtkM_CE27OPAE6Mlvk3nDn68J17AR4Dm4",
  authDomain: "shopco-f32d7.firebaseapp.com",
  projectId: "shopco-f32d7",
  storageBucket: "shopco-f32d7.firebasestorage.app",
  messagingSenderId: "923446928625",
  appId: "1:923446928625:web:3abe9ee61522055db3b550",
  measurementId: "G-Q5P4BWZTNW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);