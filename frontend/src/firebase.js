import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyB7CEy29gvgNg4GQYFrER1MT5r3t4EW10Q",
  authDomain: "peer-project-846a4.firebaseapp.com",
  projectId: "peer-project-846a4",
  storageBucket: "peer-project-846a4.firebasestorage.app",
  messagingSenderId: "194188163958",
  appId: "1:194188163958:web:30509399586e5e52479857",
  measurementId: "G-H720W2GSFE"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth();