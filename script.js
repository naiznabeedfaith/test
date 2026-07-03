/* ==========================
   SOULYN WEBSITE SCRIPT
========================== */

// Welcome Message
window.addEventListener("load", () => {
    console.log("Welcome to Soulyn");
});

// ==========================
// Sticky Navbar Shadow
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
    } else {
        navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,0.08)";
    }
});

// ==========================
// Newsletter Form
// ==========================

const form = document.querySelector(".newsletter form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = this.querySelector("input").value;

        if (email === "") {
            alert("Please enter your email.");
        } else {
            alert("Thank you for subscribing to Soulyn!");
            this.reset();
        }
    });
}

// ==========================
// Product Buttons
// ==========================

const cartButtons = document.querySelectorAll(".product-card button");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Product added to cart!");
    });
});

// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
// ==========================
// Back To Top Button
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});