// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcr0rMmdj7fIFje_9JBgnAKeNdxiS6GC8",
  authDomain: "image-uploader-yt-e760b.firebaseapp.com",
  projectId: "image-uploader-yt-e760b",
  storageBucket: "image-uploader-yt-e760b.firebasestorage.app",
  messagingSenderId: "226187684627",
  appId: "1:226187684627:web:9fb58127501b4fc8a748e6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const storage = getStorage(app);

export default storage;