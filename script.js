const gstRate = 0.05;
let cartQuantity = 0;

const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let shoppingCart = {};
let nextOrderId = 101;

const cartElement = document.getElementById("cartItems");
const searchInput = document.getElementById("search");

// Calculate total price

function calculateTotal(price, quantity) {
    return price * quantity;
}

// Calculate GST and discount

const calculateGST = function(amount) {
    return amount * gstRate;
};

const calculateDiscount = (amount) => amount * 0.10;

// Display food menu

function displayMenu(search = "") {
    const foodList = document.getElementById("foodList");

    const matchingFoods = foods.filter(food =>
        food.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    foodList.innerHTML = "";

    matchingFoods.forEach(food => {
        foodList.innerHTML += `
            <div class="food-card">
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button class="add-btn" onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });

    if (matchingFoods.length === 0) {
        foodList.textContent = "No matching food items.";
    }
}

// Add item to cart

function addToCart(id) {
    if (!foods.some(food => food.id === id)) {
        return;
    }

    shoppingCart[id] = (shoppingCart[id] || 0) + 1;

    displayCart();

    cartElement.dispatchEvent(new Event("itemAdded"));
}

// Increase or decrease quantity

function changeQuantity(id, amount) {
    if (!shoppingCart[id]) {
        return;
    }

    shoppingCart[id] += amount;

    if (shoppingCart[id] <= 0) {
        delete shoppingCart[id];
    }

    displayCart();
}

// Update quantity

function updateQuantity(id, quantity) {
    quantity = Number(quantity);

    if (shoppingCart[id] && Number.isSafeInteger(quantity) && quantity > 0) {
        shoppingCart[id] = quantity;
    }

    displayCart();
}

// Remove an item

function removeItem(id) {
    delete shoppingCart[id];
    displayCart();
}

// Display shopping cart

function displayCart() {
    cartElement.innerHTML = "";

    let subtotal = 0;
    cartQuantity = 0;

    foods.forEach(food => {
        const quantity = shoppingCart[food.id];

        if (quantity) {
            const amount = calculateTotal(food.price, quantity);

            subtotal += amount;
            cartQuantity += quantity;

            cartElement.innerHTML += `
                <tr>
                    <td>${food.name}</td>
                    <td>₹${food.price}</td>

                    <td class="quantity-controls">

                        <button onclick="changeQuantity(${food.id}, -1)">
                            -
                        </button>

                        <input type="number" min="1"
                               class="quantity-input"
                               value="${quantity}"
                               onchange="updateQuantity(${food.id}, this.value)">

                        <button onclick="changeQuantity(${food.id}, 1)">
                            +
                        </button>

                    </td>

                    <td>₹${amount.toFixed(2)}</td>

                    <td>
                        <button onclick="removeItem(${food.id})">
                            Remove
                        </button>
                    </td>
                </tr>
            `;
        }
    });

    if (cartQuantity === 0) {
        cartElement.innerHTML = `
            <tr>
                <td colspan="5">Your cart is empty</td>
            </tr>
        `;
    }

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const finalBill = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("total").textContent =
        "₹" + finalBill.toFixed(2);
}

// Search food items

searchInput.addEventListener("input", function() {
    displayMenu(this.value);
});

// Cart update event

cartElement.addEventListener("itemAdded", function() {
    console.log("Cart updated");
});

// Custom order event

document.addEventListener("orderPlaced", function(event) {
    console.log("Order placed:", event.detail);
});

// Place order

document.getElementById("placeOrderBtn").addEventListener("click", function() {

    if (cartQuantity === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!confirm("Do you want to place the order?")) {
        return;
    }

    const customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {
        return;
    }

    const orderId = nextOrderId++;
    const bill = document.getElementById("total").textContent;

    document.getElementById("orderStatus").textContent =
        "Order #" + orderId + " placed by " + customerName.trim() +
        " | Bill: " + bill;

    alert("Order placed successfully! Thank you, " + customerName.trim());

    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: {
            orderId: orderId,
            status: "Success"
        }
    }));

    shoppingCart = {};
    displayCart();
});

// Initialize application

(function() {
    displayMenu();
    displayCart();
    console.log("Canteen ordering system initialized");
})();
if (typeof Typewriter !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const typewriter = new Typewriter(
        document.getElementById("welcomeText"),
        {
            delay: 60,
            loop: false,
            cursor: ""
        }
    );

    typewriter
        .typeString("Welcome to RGUKT Canteen!")
        .start();
}