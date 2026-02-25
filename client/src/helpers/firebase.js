import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { initializeApp } from "firebase/app";
import { getEvn } from "./getEnv";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBfflGt2Sa1yvj5xA-sJqqm-dcsLV3eIFs",
  authDomain: "developer-c4b16.firebaseapp.com",
  projectId: "developer-c4b16",
  storageBucket: "developer-c4b16.firebasestorage.app",
  messagingSenderId: "308332733511",
  appId: "1:308332733511:web:2474a49389eab565857d62"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export { auth, provider }