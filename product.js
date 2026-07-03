/* =====================================
   SOULYN PRODUCT PAGE
===================================== */

// ===========================
// Change Main Image
// ===========================

const mainImage = document.querySelector(".main-image");
const thumbnails = document.querySelectorAll(".thumbnail-row img");

thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", () => {
        mainImage.src = thumb.src;

        thumbnails.forEach(img => img.style.border = "2px solid transparent");
        thumb.style.border = "2px solid #b8860b";
    });
});

// ===========================
// Size Selection
// ===========================

const sizeButtons = document.querySelectorAll(".sizes button");

sizeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        sizeButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});

// ===========================
// Color Selection
// ===========================

const colorButtons = document.querySelectorAll(".colors span");

colorButtons.forEach((color) => {
    color.addEventListener("click", () => {
        colorButtons.forEach(c => c.style.border = "2px solid #ddd");
        color.style.border = "3px solid #b8860b";
    });
});

// ===========================
// Quantity Validation
// ===========================

const quantityInput = document.querySelector(".product-info input");

quantityInput.addEventListener("change", () => {
    if (quantityInput.value < 1) {
        quantityInput.value = 1;
    }
});

// ===========================
// Add to Cart
// ===========================

const cartButton = document.querySelector(".cart");

cartButton.addEventListener("click", () => {

    const selectedSize =
        document.querySelector(".sizes button.active");

    if (!selectedSize) {
        alert("Please select a size.");
        return;
    }

    alert(
        "Added to Cart!\n\n" +
        "Product: Elegant Floral Dress\n" +
        "Size: " + selectedSize.textContent + "\n" +
        "Quantity: " + quantityInput.value
    );
});

// ===========================
// Buy Now
// ===========================

const buyButton = document.querySelector(".buy");

buyButton.addEventListener("click", () => {

    const selectedSize =
        document.querySelector(".sizes button.active");

    if (!selectedSize) {
        alert("Please select a size.");
        return;
    }

    alert("Redirecting to Checkout...");
});

// ===========================
// Related Products
// ===========================

const relatedButtons =
    document.querySelectorAll(".related button");

relatedButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("This product page will open here.");

    });

});