import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCUXbmYLjUWR2x2kDdQigNIwcm67T76frA",
  authDomain: "student-management-app-10aec.firebaseapp.com",
  projectId: "student-management-app-10aec",
  storageBucket: "student-management-app-10aec.firebasestorage.app",
  messagingSenderId: "145250612391",
  appId: "1:145250612391:web:bfba2b78fea17ec4c09782",
  measurementId: "G-HX04V8VK91"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db=getFirestore(app);
const provider = new GoogleAuthProvider();
export { provider };
export default app;

