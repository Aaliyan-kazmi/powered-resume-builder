import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBo9c4XAQkQD8RW1Tydx7cWig22-SXmHSI",
  authDomain: "powered-resume-builder-82655.firebaseapp.com",
  projectId: "powered-resume-builder-82655",
  storageBucket: "powered-resume-builder-82655.firebasestorage.app",
  messagingSenderId: "973277035810",
  appId: "1:973277035810:web:4a0c0d8515a48f18f3397b",
  measurementId: "G-9JBTN7Q6YJ",
}

const app = initializeApp(firebaseConfig)
const auth = getAuth()
const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)

export { app, auth, googleProvider }
