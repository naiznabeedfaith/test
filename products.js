import { db } from "../firebase.js";
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

console.log("Products.js Loaded");

document.getElementById("addProduct").addEventListener("click", async () => {

    console.log("Button Clicked");

    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value.trim();
    const category = document.getElementById("productCategory").value.trim();
    const description = document.getElementById("productDescription").value.trim();

    if (!name || !price || !category || !description) {
        alert("Please fill all fields.");
        return;
    }

    const product = {
        name,
        price: Number(price),
        category,
        description,
        createdAt: new Date()
    };

    console.log(product);

    try {

        console.log("Saving product...");

        const docRef = await addDoc(collection(db, "products"), product);

        console.log("Product Added Successfully:", docRef.id);

        alert("Product Added!");

    } catch (error) {

        console.error("ERROR:", error);
        alert(error.message);

    }

});