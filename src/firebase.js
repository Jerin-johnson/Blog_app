// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";
import {getFirestore} from "firebase/firestore"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAcxWHICf69aath4IrIUHuvQFkn9XoSP8g",
  authDomain: "reactblogapp-5e360.firebaseapp.com",
  projectId: "reactblogapp-5e360",
  storageBucket: "reactblogapp-5e360.firebasestorage.app",
  messagingSenderId: "147655584431",
  appId: "1:147655584431:web:49c0ba95b148364881c25a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);