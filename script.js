
/* ========================================
   1. MOBILE NAVIGATION MENU
======================================== */

// Select menu elements
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

// Open and close mobile menu
menuToggle.addEventListener('click', () => {

    const open = mainNav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(open));

    menuToggle.textContent = open ? '×' : '☰';

});

// Close menu when a navigation link is clicked
mainNav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        mainNav.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.textContent = '☰';

    });

});


/* ========================================
   2. CART VARIABLES
======================================== */

// Cart array
let cart = [];

// Select cart elements
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

// Toast notification element
const toast = document.getElementById('toast');

let toastTimer;


/* ========================================
   3. TOAST NOTIFICATION
======================================== */

// Display notification message
function showToast(message) {

    toast.textContent = message;

    toast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove('show');

    }, 2200);

}


/* ========================================
   4. OPEN AND CLOSE CART
======================================== */

// Open cart panel
function openCart() {

    cartPanel.classList.add('open');

    cartPanel.setAttribute('aria-hidden', 'false');

    cartOverlay.hidden = false;

}

// Close cart panel
function closeCart() {

    cartPanel.classList.remove('open');

    cartPanel.setAttribute('aria-hidden', 'true');

    cartOverlay.hidden = true;

}


/* ========================================
   5. CART BUTTON EVENTS
======================================== */

// Open cart on button click
document.getElementById('cartButton').addEventListener('click', openCart);

// Close cart on close button click
document.getElementById('closeCart').addEventListener('click', closeCart);

// Close cart when overlay is clicked
cartOverlay.addEventListener('click', closeCart);


/* ========================================
   6. RENDER CART ITEMS
======================================== */

function renderCart() {

    // Calculate total quantity
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    // Calculate total price
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    // Update cart count and total
    cartCount.textContent = count;

    cartTotal.textContent = `₹${total}`;

    // Display message when cart is empty
    if (!cart.length) {

        cartItems.innerHTML = '<p class="cart-empty">Your bag is waiting for something sweet.</p>';

        return;

    }

    // Display cart products
    cartItems.innerHTML = cart.map(item => `

        <div class="cart-row">

            <div>

                <strong>${item.name}</strong>

                <br>

                <span>₹${item.price} × ${item.qty}</span>

            </div>

            <div>

                <strong>₹${item.price * item.qty}</strong>

                <br>

                <button data-remove="${item.name}">Remove</button>

            </div>

        </div>

    `).join('');

    // Remove product from cart
    cartItems.querySelectorAll('[data-remove]').forEach(button => {

        button.addEventListener('click', () => {

            cart = cart.filter(item => item.name !== button.dataset.remove);

            renderCart();

        });

    });

}


/* ========================================
   7. ADD PRODUCTS TO CART
======================================== */

// Select all Add to Cart buttons
document.querySelectorAll('.add-button').forEach(button => {

    button.addEventListener('click', () => {

        // Get product details
        const name = button.dataset.product;

        const price = Number(button.dataset.price);

        // Check whether product already exists
        const existing = cart.find(item => item.name === name);

        // Increase quantity if product exists
        if (existing) {

            existing.qty++;

        } else {

            // Add new product to cart
            cart.push({
                name,
                price,
                qty: 1
            });

        }

        // Update cart display
        renderCart();

        // Show success message
        showToast(`${name} added to your bag`);

    });

});


/* ========================================
   8. CHECKOUT BUTTON
======================================== */

document.getElementById('checkoutButton').addEventListener('click', () => {

    // Check whether cart is empty
    if (!cart.length) {

        showToast('Add a chocolate to your bag first');

        return;

    }

    // Demo checkout message
    showToast('This is a demo cart — no payment is collected.');

});


/* ========================================
   9. PRODUCT SEARCH FUNCTIONALITY
======================================== */

// Select search elements
const searchInput = document.getElementById('searchInput');

const searchEmpty = document.getElementById('searchEmpty');

// Search products while typing
searchInput.addEventListener('input', () => {

    // Get search text
    const query = searchInput.value.trim().toLowerCase();

    let visible = 0;

    // Check all product cards
    document.querySelectorAll('.product-card').forEach(card => {

        // Match product name with search query
        const show = card.dataset.name.includes(query);

        // Show or hide product
        card.hidden = !show;

        if (show) {

            visible++;

        }

    });

    // Display message if no products found
    searchEmpty.hidden = visible !== 0;

});


/* ========================================
   10. NEWSLETTER FORM
======================================== */

document.getElementById('newsletterForm').addEventListener('submit', event => {

    // Prevent page refresh
    event.preventDefault();

    // Display success message
    document.getElementById('newsletterMessage').textContent =
        'Thank you for joining the NutriBites list!';

    // Clear form fields
    event.target.reset();

});


/* ========================================
   11. CONTACT FORM
======================================== */

document.getElementById('contactForm').addEventListener('submit', event => {

    // Prevent page refresh
    event.preventDefault();

    // Display success message
    document.getElementById('contactMessage').textContent =
        'Thank you! Your demo message has been received.';

    // Clear form fields
    event.target.reset();

});


/* ========================================
   12. DYNAMIC COPYRIGHT YEAR
======================================== */

// Automatically update footer year
document.getElementById('year').textContent = new Date().getFullYear();
