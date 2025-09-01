// Global variables
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded. Initializing...");
    updateCartCount();
    updateAuthUI();
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    console.log("Setting up event listeners...");
    
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const navMobile = document.getElementById("navMobile");
    
    if (mobileMenuToggle && navMobile) {
        mobileMenuToggle.addEventListener("click", function(e) {
            e.preventDefault();
            navMobile.classList.toggle("active");
            console.log("Mobile menu toggled.");
        });
    }
    
    // Cart functionality
    const cartIcon = document.getElementById("cartIcon");
    if (cartIcon) {
        cartIcon.addEventListener("click", openCartModal);
        console.log("Cart icon event listener added.");
    }
    
    const closeCart = document.getElementById("closeCart");
    if (closeCart) {
        closeCart.addEventListener("click", closeCartModal);
        console.log("Close cart event listener added.");
    }
    
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll(".add-to-cart-btn");
    addToCartBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            const productData = JSON.parse(this.getAttribute("data-product"));
            addToCart(productData);
            console.log("Add to cart button clicked.");
        });
    });
    
    // Checkout button
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", checkout);
        console.log("Checkout button event listener added.");
    }
    
    // Logout button
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
        console.log("Logout button event listener added.");
    }
    
    // Login form
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        console.log("Login form found. Adding submit listener.");
        loginForm.addEventListener("submit", handleLogin);
    }
    
    // Signup form
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        console.log("Signup form found. Adding submit listener.");
        signupForm.addEventListener("submit", handleSignup);
    }
}

// Ultra-simple login function with more alerts
function handleLogin(e) {
    e.preventDefault();
    console.log("handleLogin function called.");
    alert("Attempting login...");
    
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    
    if (!emailInput || !passwordInput) {
        alert("Error: Login form fields not found in DOM!");
        console.error("Login form fields not found.");
        return;
    }
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (email === "" || password === "") {
        alert("Please enter both email and password.");
        console.log("Empty email or password.");
        return;
    }
    
    // Simulate successful login
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", email.split("@")[0]);
    alert("Login successful! Redirecting to homepage.");
    console.log("Login successful. Redirecting...");
    window.location.href = "index.html";
}

// Ultra-simple signup function with more alerts
function handleSignup(e) {
    e.preventDefault();
    console.log("handleSignup function called.");
    alert("Attempting signup...");
    
    const firstNameInput = document.getElementById("firstName");
    const lastNameInput = document.getElementById("lastName");
    const emailInput = document.getElementById("signupEmail");
    const passwordInput = document.getElementById("signupPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const termsCheckbox = document.getElementById("agreeTerms");
    
    if (!firstNameInput || !lastNameInput || !emailInput || !passwordInput || !confirmPasswordInput || !termsCheckbox) {
        alert("Error: Signup form fields not found in DOM!");
        console.error("Signup form fields not found.");
        return;
    }
    
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();
    const termsAccepted = termsCheckbox.checked;
    
    if (firstName === "" || lastName === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill in all fields.");
        console.log("Empty signup fields.");
        return;
    }
    
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        console.log("Passwords do not match.");
        return;
    }
    
    if (!termsAccepted) {
        alert("Please accept the terms and conditions.");
        console.log("Terms not accepted.");
        return;
    }
    
    // Simulate successful signup
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", firstName + " " + lastName);
    alert("Account created successfully! Redirecting to homepage.");
    console.log("Signup successful. Redirecting...");
    window.location.href = "index.html";
}

// Update authentication UI
function updateAuthUI() {
    console.log("Updating Auth UI...");
    const authLinks = document.getElementById("authLinks");
    const userWelcome = document.getElementById("userWelcome");
    const userNameSpan = document.getElementById("userName");
    
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const currentUser = localStorage.getItem("currentUser") || "";
    
    if (isLoggedIn && currentUser) {
        if (authLinks) authLinks.style.display = "none";
        if (userWelcome) userWelcome.style.display = "flex";
        if (userNameSpan) userNameSpan.textContent = currentUser;
        console.log("User is logged in. UI updated.");
    } else {
        if (authLinks) authLinks.style.display = "flex";
        if (userWelcome) userWelcome.style.display = "none";
        console.log("User is logged out. UI updated.");
    }
}

// Logout function
function logout() {
    console.log("Logout function called.");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    alert("Logged out successfully!");
    console.log("Logged out. Redirecting...");
    window.location.href = "index.html";
}

// Cart functionality (unchanged)
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    alert(product.name + " added to cart!");
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartDisplay();
    saveCart();
    alert("Item removed from cart");
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            updateCartDisplay();
            saveCart();
        }
    }
}

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    
    if (!cartItems || !cartTotal) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = "<p class=\"empty-cart\">Your cart is empty</p>";
        cartTotal.textContent = "$0.00";
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = "";
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(\'${item.id}\', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(\'${item.id}\', 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(\'${item.id}\')">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = "$" + total.toFixed(2);
}

function openCartModal() {
    const cartModal = document.getElementById("cartModal");
    if (cartModal) {
        updateCartDisplay();
        cartModal.style.display = "flex";
    }
}

function closeCartModal() {
    const cartModal = document.getElementById("cartModal");
    if (cartModal) {
        cartModal.style.display = "none";
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    alert("Order processed successfully! Thank you for shopping with us!");
    
    // Clear cart
    cart = [];
    updateCartCount();
    saveCart();
    closeCartModal();
    
    // Redirect to homepage
    window.location.href = "index.html";
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Close mobile menu when clicking outside
document.addEventListener("click", function(e) {
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const navMobile = document.getElementById("navMobile");
    
    if (mobileMenuToggle && navMobile && !mobileMenuToggle.contains(e.target) && !navMobile.contains(e.target)) {
        navMobile.classList.remove("active");
    }
});

// Close cart modal when clicking outside
document.addEventListener("click", function(e) {
    const cartModal = document.getElementById("cartModal");
    const cartContent = document.querySelector(".cart-content");
    
    if (cartModal && cartContent && e.target === cartModal) {
        closeCartModal();
    }
});

