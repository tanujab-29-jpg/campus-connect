import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const department = document.getElementById("department").value;
    const password = document.getElementById("regPassword").value;

    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        await setDoc(doc(db, "students", user.uid), {
            name: name,
            studentId: studentId,
            email: email,
            department: department
        });

        alert("Registration successful!");

        window.location.href = "login.html";

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});