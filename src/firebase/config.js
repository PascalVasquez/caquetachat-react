 import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDehFdJAKNzvCGPRB3rca6VmEMTvdpO-2M",
  authDomain: "caquetachat.firebaseapp.com",
  projectId: "caquetachat",
  storageBucket: "caquetachat.firebasestorage.app",
  messagingSenderId: "911518784033",
  appId: "1:911518784033:web:9c003be112ad6880a1e160"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
