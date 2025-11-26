

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // for orders later
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyDtkM_CE27OPAE6Mlvk3nDn68J17AR4Dm4",
  authDomain: "shopco-f32d7.firebaseapp.com",
  projectId: "shopco-f32d7",
  storageBucket: "shopco-f32d7.firebasestorage.app",
  messagingSenderId: "923446928625",
  appId: "1:923446928625:web:3abe9ee61522055db3b550",
  measurementId: "G-Q5P4BWZTNW"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
