import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCY3wg6ttK4zDBHf3EHDOBaLDwAlYuCt_c",
    authDomain: "educare-coaching-institu.firebaseapp.com",
    projectId: "educare-coaching-institu",
    storageBucket: "educare-coaching-institu.firebasestorage.app",
    messagingSenderId: "46880195876",
    appId: "1:46880195876:web:562e16192edd7d806b5fb1",
    measurementId: "G-CXHRLZ7B11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
