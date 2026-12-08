// Firebase client configuration for IS Urban Zone.
// This file contains public web-app configuration only.
// Never put service-account keys or private credentials in this file.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBobn5kblAsh4Xrdn-U0U-Eg50RWtlwJyw",
  authDomain: "is-urban-zone.firebaseapp.com",
  projectId: "is-urban-zone",
  storageBucket: "is-urban-zone.firebasestorage.app",
  messagingSenderId: "753411652625",
  appId: "1:753411652625:web:3fa32b06f2980e83b285b0"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
