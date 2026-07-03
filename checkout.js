/* ==========================================
   SOULYN CHECKOUT
========================================== */

const placeOrderBtn = document.querySelector(".place-order");

// Billing fields
const fullName = document.querySelector('input[placeholder="Full Name"]');
const email = document.querySelector('input[placeholder="Email Address"]');
const phone = document.querySelector('input[placeholder="Phone Number"]');
const house = document.querySelector('input[placeholder="House / Building"]');
const street = document.querySelector('input[placeholder="Street"]');
const city = document.querySelector('input[placeholder="City"]');
const state = document.querySelector('input[placeholder="State"]');
const pin = document.querySelector('input[placeholder="PIN Code"]');

placeOrderBtn.addEventListener("click", function () {

    // Check required fields
    if (
        fullName.value.trim() === "" ||
        email.value.trim() === "" ||
        phone.value.trim() === "" ||
        house.value.trim() === "" ||
        street.value.trim() === "" ||
        city.value.trim() === "" ||
        state.value.trim() === "" ||
        pin.value.trim() === ""
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    // Basic email validation
    if (!email.value.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Basic phone validation
    if (phone.value.length < 10) {
        alert("Please enter a valid phone number.");
        return;
    }

    // Payment method
    const payment = document.querySelector('input[name="payment"]:checked').parentElement.textContent.trim();

    alert(
        "🎉 Order Placed Successfully!\n\n" +
        "Customer: " + fullName.value +
        "\nPayment: " + payment +
        "\n\nThank you for shopping with Soulyn!"
    );

    // Redirect after success
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);

});