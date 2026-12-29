/* =====================================
   ARC FOOD & BEVERAGES
   SHOPPING CART SYSTEM
===================================== */


// GET CART FROM LOCAL STORAGE

function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem("arcCart")
        ) || [];

    } catch (error) {

        return [];

    }

}


// SAVE CART

function saveCart(cart) {

    localStorage.setItem(
        "arcCart",
        JSON.stringify(cart)
    );

    updateCartCount();

    renderCart();

}


// FORMAT NAIRA

function formatNaira(amount) {

    return new Intl.NumberFormat("en-NG", {

        style: "currency",

        currency: "NGN"

    }).format(amount);

}


// UPDATE CART COUNT

function updateCartCount() {

    const cart = getCart();

    const totalItems = cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);


    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        cartCount.textContent = totalItems;

    }

}


// REMOVE PRODUCT

function removeFromCart(productId) {

    let cart = getCart();

    cart = cart.filter(item => {

        return item.id !== productId;

    });

    saveCart(cart);

}


// CHANGE QUANTITY

function changeQuantity(productId, change) {

    const cart = getCart();

    const product = cart.find(item => {

        return item.id === productId;

    });


    if (!product) return;


    product.quantity += change;


    if (product.quantity <= 0) {

        removeFromCart(productId);

        return;

    }


    saveCart(cart);

}


// CLEAR CART

function clearCart() {

    const confirmed = confirm(
        "Are you sure you want to clear your shopping cart?"
    );


    if (confirmed) {

        localStorage.removeItem("arcCart");

        updateCartCount();

        renderCart();

    }

}


// RENDER CART

function renderCart() {

    const cartItems = document.getElementById("cart-items");

    const emptyCart = document.getElementById("empty-cart");

    const cartActions = document.getElementById("cart-actions");

    const cartSummary = document.getElementById("cart-summary");


    if (!cartItems) return;


    const cart = getCart();


    if (cart.length === 0) {

        cartItems.innerHTML = "";

        emptyCart.style.display = "block";

        cartActions.style.display = "none";

        cartSummary.style.display = "none";

        return;

    }


    emptyCart.style.display = "none";

    cartActions.style.display = "flex";

    cartSummary.style.display = "block";


    let subtotal = 0;


    cartItems.innerHTML = cart.map(item => {

        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;


        return `

            <div class="cart-item">

                <div class="cart-product">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                    <div>

                        <h4>${item.name}</h4>

                        <button
                            onclick="removeFromCart('${item.id}')"
                        >

                            <i class="fas fa-trash"></i>
                            Remove

                        </button>

                    </div>

                </div>


                <div class="cart-item-price">

                    ${formatNaira(item.price)}

                </div>


                <div class="quantity-control">

                    <button
                        onclick="changeQuantity('${item.id}', -1)"
                        aria-label="Decrease quantity"
                    >

                        <i class="fas fa-minus"></i>

                    </button>


                    <span>${item.quantity}</span>


                    <button
                        onclick="changeQuantity('${item.id}', 1)"
                        aria-label="Increase quantity"
                    >

                        <i class="fas fa-plus"></i>

                    </button>

                </div>


                <div class="cart-item-total">

                    ${formatNaira(itemTotal)}

                </div>

            </div>

        `;

    }).join("");


    document.getElementById("cart-subtotal").textContent =
        formatNaira(subtotal);


    document.getElementById("cart-total").textContent =
        formatNaira(subtotal);

}


// INITIALISE CART

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    renderCart();


    const clearButton = document.getElementById("clear-cart");

    if (clearButton) {

        clearButton.addEventListener("click", clearCart);

    }

});