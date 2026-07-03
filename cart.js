/* ==========================================
   SOULYN SHOPPING CART
========================================== */

// Select Elements
const plusButtons = document.querySelectorAll(".plus");
const minusButtons = document.querySelectorAll(".minus");
const removeButtons = document.querySelectorAll(".remove");

const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");

const couponInput = document.querySelector(".cart-summary input");
const couponButton = document.querySelector(".coupon-btn");

const checkoutButton = document.querySelector(".checkout-btn");

// Product Price
const productPrice = 1999;

// ==========================================
// UPDATE TOTAL
// ==========================================

function updateTotal() {

    let subtotal = 0;

    document.querySelectorAll(".cart-item").forEach(item => {

        const qty = parseInt(
            item.querySelector("input").value
        );

        subtotal += qty * productPrice;

    });

    subtotalElement.textContent = "₹" + subtotal;
    totalElement.textContent = "₹" + subtotal;

}

// ==========================================
// PLUS BUTTON
// ==========================================

plusButtons.forEach(button => {

    button.addEventListener("click", () => {

        const input = button.previousElementSibling;

        input.value++;

        updateTotal();

    });

});

// ==========================================
// MINUS BUTTON
// ==========================================

minusButtons.forEach(button => {

    button.addEventListener("click", () => {

        const input = button.nextElementSibling;

        if (input.value > 1) {

            input.value--;

            updateTotal();

        }

    });

});

// ==========================================
// REMOVE PRODUCT
// ==========================================

removeButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.closest(".cart-item").remove();

        updateTotal();

    });

});

// ==========================================
// COUPON
// ==========================================

couponButton.addEventListener("click", () => {

    const code = couponInput.value.trim().toUpperCase();

    let subtotal = parseInt(
        subtotalElement.textContent.replace("₹", "")
    );

    if (code === "SOULYN10") {

        let discount = subtotal * 0.10;

        let total = subtotal - discount;

        totalElement.textContent = "₹" + total.toFixed(0);

        alert("Coupon Applied Successfully!");

    }

    else {

        alert("Invalid Coupon Code");

    }

});

// ==========================================
// CHECKOUT
// ==========================================

checkoutButton.addEventListener("click", () => {

    alert("Redirecting to Checkout...");

    window.location.href = "checkout.html";

});

// ==========================================
// INITIAL TOTAL
// ==========================================

updateTotal();