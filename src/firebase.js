import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBAWMN_0o0ZCIEQXfCHE_xkfsE6Y3SctMw",
  authDomain: "auth-6c7d8.firebaseapp.com",
  projectId: "auth-6c7d8",
  appId: "1:289813045761:web:e04eabc752090976ad9600"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
