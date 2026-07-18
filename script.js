/*==================================
    DEVOTED ACCESSORIES
    SHOPPING CART SYSTEM
===================================*/

//==============================
// ELEMENTS
//==============================

const cartIcon = document.getElementById("cartIcon");
const cartModal = document.getElementById("cartModal");
const closeBtn = document.querySelector(".close");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const subtotal = document.getElementById("subtotal");
const delivery = document.getElementById("delivery");
const total = document.getElementById("total");

const clearCart = document.getElementById("clearCart");
const checkout = document.getElementById("checkout");

const successModal = document.getElementById("successModal");
const continueShopping = document.getElementById("continueShopping");
const receiptNumber = document.getElementById("receiptNumber");

const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");

const buttons = document.querySelectorAll(".cart-btn");

const DELIVERY_FEE = 50;

let cart = [];

cartIcon.addEventListener("click", () => {

    cartModal.style.display = "flex";

});

closeBtn.addEventListener("click", () => {

    cartModal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if (e.target === cartModal) {

        cartModal.style.display = "none";

    }

});

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const product = button.closest(".product");

        const id = product.dataset.id;

        const name =
            product.querySelector(".product-name").innerText;

        const price = Number(

            product.querySelector(".product-price")
            .innerText
            .replace("GH₵", "")

        );

        const image =
            product.querySelector(".product-image").src;

        const existing =
            cart.find(item => item.id === id);

        if (existing) {

            removeFromCart(id);

        }

        else {

            addToCart(id, name, price, image);

        }

    });

});

function addToCart(id, name, price, image) {

    cart.push({

        id,
        name,
        price,
        image,
        quantity: 1

    });

    const btn = document.querySelector(

        `.product[data-id="${id}"] .cart-btn`

    );

    btn.innerText = "Remove from Cart";

    btn.classList.add("remove");

    renderCart();

}

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    const btn = document.querySelector(

        `.product[data-id="${id}"] .cart-btn`

    );

    btn.innerText = "Add to Cart";

    btn.classList.remove("remove");

    renderCart();

}

function renderCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

        <p class="empty-cart">

            Your cart is empty.

        </p>

        `;

        updateTotals();

        return;

    }

    cartItems.innerHTML = "";

    cart.forEach(item => {

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">

            <div class="item-info">

                <h3>${item.name}</h3>

                <p class="item-price">

                    GH₵${item.price}

                </p>

                <div class="quantity">

                    <button
                    onclick="decrease('${item.id}')">

                    -

                    </button>

                    <span>

                    ${item.quantity}

                    </span>

                    <button
                    onclick="increase('${item.id}')">

                    +

                    </button>

                </div>

            </div>

            <button
            class="remove-item"
            onclick="removeFromCart('${item.id}')">

            Remove

            </button>

        </div>

        `;

    });

    updateTotals();

}

function updateTotals() {

    let sub = 0;

    cart.forEach(item => {

        sub += item.price * item.quantity;

    });

    subtotal.innerText = "GH₵" + sub;

    if (sub === 0) {

        delivery.innerText = "GH₵0";

        total.innerText = "GH₵0";

    }

    else {

        delivery.innerText = "GH₵" + DELIVERY_FEE;

        total.innerText =
            "GH₵" + (sub + DELIVERY_FEE);

    }

    const totalItems = cart.reduce(

        (sum, item) => sum + item.quantity,

        0

    );

    cartCount.innerText = totalItems;

}

//==================================
// SAVE CART
//==================================

function saveCart() {

    localStorage.setItem("devotedCart", JSON.stringify(cart));

}

//==================================
// SAVE CUSTOMER DETAILS
//==================================

function saveCustomerDetails() {

    const customer = {

        name: customerName.value,

        email: customerEmail.value,

        phone: customerPhone.value,

        address: customerAddress.value

    };

    localStorage.setItem(
        "devotedCustomer",
        JSON.stringify(customer)
    );

}

//==================================
// LOAD CUSTOMER DETAILS
//==================================

function loadCustomerDetails() {

    const customer = JSON.parse(

        localStorage.getItem("devotedCustomer")

    );

    if (!customer) return;

    customerName.value = customer.name || "";

    customerEmail.value = customer.email || "";

    customerPhone.value = customer.phone || "";

    customerAddress.value = customer.address || "";

}

customerName.addEventListener("input", saveCustomerDetails);

customerEmail.addEventListener("input", saveCustomerDetails);

customerPhone.addEventListener("input", saveCustomerDetails);

customerAddress.addEventListener("input", saveCustomerDetails);

//==================================
// INCREASE
//==================================

function increase(id) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity++;

    renderCart();

    saveCart();

}

//==================================
// DECREASE
//==================================

function decrease(id) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (item.quantity > 1) {

        item.quantity--;

    }

    else {

        removeFromCart(id);

        return;

    }

    renderCart();

    saveCart();

}

function addToCart(id, name, price, image) {

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            id,

            name,

            price,

            image,

            quantity: 1

        });

    }

    const btn = document.querySelector(

        `.product[data-id="${id}"] .cart-btn`

    );

    btn.innerText = "Remove from Cart";

    btn.classList.add("remove");

    renderCart();

    saveCart();

}

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    const btn = document.querySelector(

        `.product[data-id="${id}"] .cart-btn`

    );

    if (btn) {

        btn.innerText = "Add to Cart";

        btn.classList.remove("remove");

    }

    renderCart();

    saveCart();

}

//==================================
// CLEAR CART
//==================================

clearCart.addEventListener("click", () => {

    if (!confirm("Clear your shopping cart?")) return;

    cart = [];

    document.querySelectorAll(".cart-btn").forEach(btn => {

        btn.innerText = "Add to Cart";

        btn.classList.remove("remove");

    });

    renderCart();

    saveCart();

});

//==================================
// LOAD CART
//==================================

function loadCart() {

    const saved = JSON.parse(

        localStorage.getItem("devotedCart")

    );

    if (!saved) return;

    cart = saved;

    cart.forEach(item => {

        const btn = document.querySelector(

            `.product[data-id="${item.id}"] .cart-btn`

        );

        if (btn) {

            btn.innerText = "Remove from Cart";

            btn.classList.add("remove");

        }

    });

    renderCart();

}

loadCart();

loadCustomerDetails();

//==================================
// CHECKOUT
//==================================

checkout.addEventListener("click", checkoutOrder);

function checkoutOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    if (
        customerName.value.trim() === "" ||
        customerEmail.value.trim() === "" ||
        customerPhone.value.trim() === "" ||
        customerAddress.value.trim() === ""
    ) {
        alert("Please complete all customer details.");
        return;
    }

    payWithPaystack();

}

function payWithPaystack() {

    let amount = 0;

    cart.forEach(item => {

        amount += item.price * item.quantity;

    });

    amount += DELIVERY_FEE;

    document.body.style.cursor = "wait";

    let handler = PaystackPop.setup({

        key: "pk_test_d83e7eae7a64ad347081e41c9ac76e443cb8be6e",

        email: customerEmail.value,

        amount: amount * 100,

        currency: "GHS",

        firstname: customerName.value,

        metadata: {

            custom_fields: [

                {

                    display_name: "Phone",

                    variable_name: "phone",

                    value: customerPhone.value

                },

                {

                    display_name: "Address",

                    variable_name: "address",

                    value: customerAddress.value

                }

            ]

        },

        callback: function(response){

            document.body.style.cursor = "default";

            paymentSuccessful(response.reference);

        },

        onClose: function(){

            document.body.style.cursor = "default";

            console.log("Customer closed payment.");

        }

    });

    handler.openIframe();

}

function paymentSuccessful(reference){

    const today = new Date();

        receiptNumber.innerHTML = `

        Order Reference

        <br><br>

        <strong>${reference}</strong>

        <br><br>

        ${today.toLocaleString()}

        `;

    successModal.style.display = "flex";

    cart = [];

    saveCart();

    renderCart();

    cartModal.style.display = "none";

    document.querySelectorAll(".cart-btn").forEach(btn=>{

        btn.innerText="Add to Cart";

        btn.classList.remove("remove");

    });

}

continueShopping.addEventListener("click",()=>{

    successModal.style.display="none";

});

window.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        successModal.style.display="none";

    }

});

// Footer Year

document.getElementById("year").textContent =
new Date().getFullYear();

//==============================
// BACK TO TOP BUTTON
//==============================

const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTop.style.display = "flex";

    } else {

        backToTop.style.display = "none";

    }

});

// Scroll smoothly to the top
backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});