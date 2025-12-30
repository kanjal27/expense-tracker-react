// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDnyILXva72yfsJjU5G8VizTEngYHSOzto",
  authDomain: "blogging-app-1ae06.firebaseapp.com",
  projectId: "blogging-app-1ae06",
  storageBucket: "blogging-app-1ae06.firebasestorage.app",
  messagingSenderId: "57474994922",
  appId: "1:57474994922:web:833e8b2a0314f7a4ca3d93"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
 const db = getFirestore(app);

 export { db };

