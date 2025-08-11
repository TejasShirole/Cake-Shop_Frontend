import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAagzGJ_KPXGRY3u50PHbR0CeGC5AOt8y8",
  authDomain: "myproject-4fce1.firebaseapp.com",
  projectId: "myproject-4fce1",
  storageBucket: "myproject-4fce1.firebasestorage.app",
  messagingSenderId: "93041748777",
  appId: "1:93041748777:web:3894a0b6b6cd041d3a6538"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);