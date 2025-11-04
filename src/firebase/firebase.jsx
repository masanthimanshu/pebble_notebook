import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  measurementId: "G-KSJHH8HY9L",
  messagingSenderId: "354663655460",
  projectId: "pebble-notebook-7de81",
  apiKey: "AIzaSyDg5kYxgpJpYcWmwUiLU6ZHLa6Eb3GBr5A",
  appId: "1:354663655460:web:4d60418e9af61cdfbe50b1",
  authDomain: "pebble-notebook-7de81.firebaseapp.com",
  storageBucket: "pebble-notebook-7de81.firebasestorage.app",
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
