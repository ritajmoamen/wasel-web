import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCGREpR40vVmRDo79DG92t8S3vlka1HXeY",
    authDomain: "wasel-a9254.firebaseapp.com",
    projectId: "wasel-a9254",
    storageBucket: "wasel-a9254.firebasestorage.app",
    messagingSenderId: "384853986486",
    appId: "1:384853986486:web:3deb756551cd1845e2aa17"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);