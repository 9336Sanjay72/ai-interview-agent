// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiqai-8208f.firebaseapp.com",
  projectId: "interviewiqai-8208f",
  storageBucket: "interviewiqai-8208f.firebasestorage.app",
  messagingSenderId: "671066077220",
  appId: "1:671066077220:web:25f26acc544c639be340b1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// now we have to enable authentication 
const auth=getAuth(app);

const provider=new GoogleAuthProvider();

export{auth,provider};