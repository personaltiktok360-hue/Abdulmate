// ======================================
// Hafsat Restaurant Premium Script
// ======================================

// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Close Mobile Menu After Click
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        if (navLinks) navLinks.classList.remove("active");
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// Sticky Header
const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

header.style.background="rgba(0,0,0,.88)";
header.style.boxShadow="0 10px 25px rgba(0,0,0,.35)";

}else{

header.style.background="rgba(0,0,0,.55)";
header.style.boxShadow="none";

}

});

// Active Navigation
const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(window.scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active-link");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active-link");

}

});

});

// Scroll Reveal Animation
const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:0.15});

document.querySelectorAll("section,.card,.gallery-item,.review-card").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// Gallery Zoom
document.querySelectorAll(".gallery-item img").forEach(img=>{

img.addEventListener("click",()=>{

img.classList.toggle("zoom");

});

});

// Button Hover Animation
document.querySelectorAll(".btn,button").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0px)";

});

});

// Contact Form
const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("✅ Thank you! Your reservation has been received.");

form.reset();

});

}

// Scroll To Top Button
const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="100px";
topBtn.style.right="20px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#FFD700";
topBtn.style.color="#111";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.fontSize="20px";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// Dynamic Footer Year
const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML=`© ${new Date().getFullYear()} Hafsat Restaurant. All Rights Reserved.`;

}// Order Button

document.querySelectorAll(".order-btn").forEach(button=>{

button.addEventListener("click",()=>{

alert("🍽️ Thank you! Your order has been added.");

});

});// Shopping Cart

let cart = [];
let total = 0;

document.querySelectorAll(".order-btn").forEach(button => {

button.addEventListener("click", () => {

const card = button.parentElement;

const name = card.querySelector("h3").innerText;

const price = parseInt(
card.querySelector("p").innerText.replace("$","")
);

cart.push({name,price});

total += price;

updateCart();

});

});

function updateCart() {

const cartItems = document.getElementById("cart-items");

cartItems.innerHTML = "";

let total = 0;

cart.forEach((item, index) => {

total += item.price * item.quantity;

cartItems.innerHTML += `
<div class="cart-item">

<div>

<h4>${item.name}</h4>

<p>$${item.price}</p>

</div>

<div class="qty">

<button onclick="decreaseQty(${index})">-</button>

<span>${item.quantity}</span>

<button onclick="increaseQty(${index})">+</button>

</div>

<button onclick="removeItem(${index})">🗑</button>

</div>
`;

});

document.getElementById("cart-count").textContent = cart.length;
document.getElementById("cart-total").textContent = total;

}

cartItems.innerHTML = "";

let total = 0;

cart.forEach((item, index) => {

total += item.price * item.quantity;

cartItems.innerHTML += `
<div class="cart-item">

<div>

<h4>${item.name}</h4>

<p>$${item.price}</p>

</div>

<div class="qty">

<button onclick="decreaseQty(${index})">-</button>

<span>${item.quantity}</span>

<button onclick="increaseQty(${index})">+</button>

</div>

<button onclick="removeItem(${index})">🗑</button>

</div>
`;

});

document.getElementById("cart-count").textContent = cart.length;
document.getElementById("cart-total").textContent = total;

}

cartItems.innerHTML = "";

cart.forEach(item=>{

cartItems.innerHTML += `
<div class="cart-item">
<span>${item.name}</span>
<span>$${item.price}</span>
</div>
`;

});

document.getElementById("cart-count").innerText = cart.length;

document.getElementById("cart-total").innerText = total;

}

document.getElementById("checkout-btn").addEventListener("click",()=>{

if(cart.length===0){

alert("Your cart is empty.");

return;

}

alert("✅ Thank you for your order!");

cart=[];

total=0;

updateCart();

});function increaseQty(index){

cart[index].quantity++;

updateCart();

}

function decreaseQty(index){

if(cart[index].quantity>1){

cart[index].quantity--;

}else{

cart.splice(index,1);

}

updateCart();

}

function removeItem(index){

cart.splice(index,1);

updateCart();

}const WHATSAPP_NUMBER = "2347026062629"
function orderOnWhatsApp() {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let message = "🍽 *New Restaurant Order*%0A%0A";

    cart.forEach(item => {
        message += `• ${item.name} x${item.quantity} - $${item.price * item.quantity}%0A`;
    });

    message += `%0A💰 Total: $${document.getElementById("cart-total").textContent}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    window.open(url, "_blank");
}const WHATSAPP_NUMBER = "2347026062629";
function orderOnWhatsApp() {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let message = "🍽 New Restaurant Order\n\n";

    cart.forEach(item => {
        message += `${item.name} x${item.quantity} - $${item.price * item.quantity}\n`;
    });

    message += `\nTotal: $${document.getElementById("cart-total").textContent}`;

    window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}
