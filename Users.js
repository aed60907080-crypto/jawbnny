// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEYD0IJtQgxlmDtUm32cqZFFt48JH16b0",
  authDomain: "usernames-6af02.firebaseapp.com",
  databaseURL: "https://usernames-6af02-default-rtdb.firebaseio.com",
  projectId: "usernames-6af02",
  storageBucket: "usernames-6af02.firebasestorage.app",
  messagingSenderId: "147320958756",
  appId: "1:147320958756:web:096a4f15841aff79708db1",
  measurementId: "G-Z86X05395G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);



const submit = ducoment.getElementById('submit');
submit.addEventListener("click", function(event){

       event.preventDefualt()
      const auth = getAuth();

      //inputs
const email=  document.getElementById('email').value;
const password=  document.getElementById('password').value;
createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert("creating account...")
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
    // ..
  });
})
