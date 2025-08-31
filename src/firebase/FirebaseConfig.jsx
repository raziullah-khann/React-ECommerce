import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "react-e-commerce-a3d2f.firebaseapp.com",
  projectId: "react-e-commerce-a3d2f",
  storageBucket: "react-e-commerce-a3d2f.appspot.com",
  messagingSenderId: "309692243404",
  appId: "1:309692243404:web:427a55acbee131267c1169"
};

// Initialize Firebase 
const app = initializeApp(firebaseConfig);
const fireDB = getFirestore(app);
const auth = getAuth(app)
export { fireDB, auth } ;