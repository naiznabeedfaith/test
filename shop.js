/* =====================================
   SOULYN SHOP PAGE
===================================== */

const searchInput = document.querySelector(".shop-tools input");
const categorySelect = document.querySelectorAll(".shop-tools select")[0];
const sortSelect = document.querySelectorAll(".shop-tools select")[1];

const productCards = document.querySelectorAll(".product-card");

// -----------------------------
// LIVE SEARCH
// -----------------------------

searchInput.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    productCards.forEach(card =>{

        const name = card.querySelector("h3").textContent.toLowerCase();

        if(name.includes(value)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

});

// -----------------------------
// CATEGORY FILTER
// -----------------------------

categorySelect.addEventListener("change",function(){

    const category=this.value.toLowerCase();

    productCards.forEach(card=>{

        const product=card.querySelector("h3").textContent.toLowerCase();

        if(category==="all categories"){
            card.style.display="block";
        }

        else if(product.includes(category)){
            card.style.display="block";
        }

        else{
            card.style.display="none";
        }

    });

});

// -----------------------------
// ADD TO CART
// -----------------------------

const cartButtons=document.querySelectorAll(".product-card button");

cartButtons.forEach(button=>{

button.addEventListener("click",()=>{

alert("Product Added To Cart!");

});

});