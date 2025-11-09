
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "fooddelivery-1a727.firebaseapp.com",
  projectId: "fooddelivery-1a727",
  storageBucket: "fooddelivery-1a727.firebasestorage.app",
  messagingSenderId: "608397322753",
  appId: "1:608397322753:web:82a1f4178fe51fa06b2e00"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()
export {provider,auth}
