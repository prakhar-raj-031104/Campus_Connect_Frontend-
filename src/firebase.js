// client/src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB809V9ijKKK9aWiawXwJL3uKKbKCWgJcc",
  authDomain: "campus-connect-e054e.firebaseapp.com",
  projectId: "campus-connect-e054e",
  storageBucket: "campus-connect-e054e.appspot.com",
  messagingSenderId: "318610447895",
  appId: "1:318610447895:web:193061a286bd04176c0652",
  measurementId: "G-3ZLF2Z6G9D"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Export auth functions
export { auth, googleProvider, signInWithPopup };