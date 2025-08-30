import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// ✅ Replace with your actual environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY, // ✅ Correctly placed
  authDomain: "login-foma.firebaseapp.com", // ✅ Correct domain
  projectId: "login-foma",
  storageBucket: "login-foma.appspot.com", // ✅ Corrected typo
  messagingSenderId: "167586568981",
  appId: "1:167586568981:web:e1c98fa184f0d663ace71c",
  measurementId: import.meta.env.VITE_MEASURE_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Firebase Auth setup
const auth = getAuth(app);
const provider = new GoogleAuthProvider(); // ✅ Correct instantiation

export { auth, provider };
