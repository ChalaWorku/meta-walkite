import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAuCGQEV-KOwVelLySqenVX5F91JfWKnXE",
  authDomain: "meta-media-603df.firebaseapp.com",
  projectId: "meta-media-603df",
  storageBucket: "meta-media-603df.firebasestorage.app",
  messagingSenderId: "674444110890",
  appId: "1:674444110890:web:fd1864af9c1f66b9562753",
  measurementId: "G-H7EYH0BD28"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Gara alaatti (Export) baasuu
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
