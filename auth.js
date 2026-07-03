import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

/* ==========================
   REGISTER
========================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

  registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
      alert("Passwords do not match.");
      return;
    }

    try {

      const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user,{
        displayName:name
      });

      await setDoc(
        doc(db,"users",userCredential.user.uid),
        {
          name:name,
          email:email,
          createdAt:new Date()
        }
      );

      alert("Registration Successful!");

      window.location.href="login.html";

    }

    catch(error){

      alert(error.message);

    }

  });

}

/* ==========================
   LOGIN
========================== */

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",async(e)=>{

e.preventDefault();

const email=document.getElementById("loginEmail").value.trim();

const password=document.getElementById("loginPassword").value;

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

alert("Welcome to Soulyn!");

window.location.href="index.html";

}

catch(error){

alert(error.message);

}

});

}

/* ==========================
   LOGOUT
========================== */

window.logout = async function(){

try{

await signOut(auth);

alert("Logged Out Successfully");

window.location.href="login.html";

}

catch(error){

alert(error.message);

}

}