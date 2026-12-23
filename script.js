const canteenName = "Campus Canteen";
const gstRate = 0.05;
let cartQuantity = 0;

document.getElementById("scopeBtn").addEventListener("click", function () {

    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    let result = `var: ${foodItem}
let: ${quantity}
const: ${price}\n\n`;

    // Global scope
    result += `Global Scope: ${canteenName}\n`;

    // Function scope
    function calculateBill() {
        let bill = price * quantity;
        result += `Function Scope: ${bill}\n`;
    }

    calculateBill();

    // Block scope
    if (true) {
        let discount = 50;
        const gst = 5;

        result += `Block Scope: Discount = ${discount}, GST = ${gst}%\n`;
    }

    // Lexical scope
    function cart() {
        let total = 500;

        function displayTotal() {
            result += `Lexical Scope: ${total}\n`;
        }

        displayTotal();
    }

    cart();

    document.getElementById("scopeOutput").textContent = result;

    console.log(result);
});
// 1. Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}

// 2. Function Expression

const calculateGST = function (amount) {
    return amount * gstRate;
};

// 3. Arrow Function

const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters and return value

function welcome() {
    console.log("Welcome to Campus Canteen");
}

function showFunction(message) {
    document.getElementById("functionOutput").textContent = message;
    console.log(message);
}

document.getElementById("declarationBtn").addEventListener("click", function () {
    showFunction("Total Price: ₹" + calculateTotal(150, 2));
});

document.getElementById("expressionBtn").addEventListener("click", function () {
    showFunction("GST: ₹" + calculateGST(500));
});

document.getElementById("arrowBtn").addEventListener("click", function () {
    showFunction("Discount: ₹" + calculateDiscount(500));
});

// 4. Anonymous Function

document.getElementById("anonymousBtn").addEventListener("click", function () {
    welcome();
    showFunction("Anonymous function executed successfully!");
});

// 5. IIFE

(function () {
    console.log("Canteen Application Initialized");
})();

document.getElementById("iifeBtn").addEventListener("click", function () {
    (function () {
        showFunction("IIFE executed immediately!");
    })();
});
function showEvent(message) {
    document.getElementById("eventOutput").textContent = message;
    console.log(message);
}

const mouseBtn = document.getElementById("mouseBtn");

const mouseEvents = [
    "click", "dblclick", "mouseover", "mouseout",
    "mousedown", "mouseup", "mousemove"
];

mouseEvents.forEach(function (eventName) {
    mouseBtn.addEventListener(eventName, function () {
        showEvent("Mouse Event: " + eventName);
    });
});

const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {
    showEvent("Key pressed: " + event.key);
});

keyboardInput.addEventListener("keyup", function (event) {
    showEvent("Key released: " + event.key);
});

const formName = document.getElementById("formName");

["focus", "blur", "input", "change"].forEach(function (eventName) {
    formName.addEventListener(eventName, function () {
        showEvent("Form Event: " + eventName + " | " + formName.value);
    });
});

document.getElementById("eventForm").addEventListener("submit", function (event) {
    event.preventDefault();
    showEvent("Form submitted by " + formName.value);
});

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM is ready");
});

window.addEventListener("load", function () {
    console.log("Page loaded");
});

window.addEventListener("resize", function () {
    console.log("Window resized");
});

window.addEventListener("scroll", function () {
    console.log("Page scrolled");
});
function showTrigger(message) {
    document.getElementById("triggerOutput").textContent = message;
    console.log(message);
}

// Inline Event Handling

function inlineEvent() {
    showTrigger("Inline event executed");
}

// DOM Event Property

document.getElementById("propertyBtn").onclick = function () {
    showTrigger("DOM event property executed");
};

// addEventListener

function triggerMessage() {
    showTrigger("Event listener executed");
}

const triggerBtn = document.getElementById("triggerBtn");

triggerBtn.addEventListener("click", triggerMessage);

// removeEventListener

document.getElementById("removeListenerBtn").addEventListener("click", function () {
    triggerBtn.removeEventListener("click", triggerMessage);
    showTrigger("Event listener removed");
});

// Programmatic click

document.getElementById("autoAddBtn").addEventListener("click", function () {
    const button = document.querySelector("#foodList .add-btn");

    if (button) {
        button.click();
        showTrigger("Item automatically added to cart");
    } else {
        showTrigger("No food item available");
    }
});

// dispatchEvent

const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("itemAdded", function () {
    showTrigger("Custom cart update event received");
});

// CustomEvent

document.addEventListener("orderPlaced", function (event) {
    showTrigger("Order ID: " + event.detail.orderId +
                " | Status: " + event.detail.status);
});

document.getElementById("customEventBtn").addEventListener("click", function () {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Demo Success"
        }
    });

    document.dispatchEvent(orderEvent);
});
// Alert Box

document.getElementById("alertBtn").addEventListener("click", function () {
    alert("Order placed successfully!");
});

// Confirm Box

document.getElementById("confirmBtn").addEventListener("click", function () {
    const result = confirm("Do you want to place the order?");

    document.getElementById("popupOutput").textContent =
        result ? "Order Confirmed" : "Order Cancelled";
});

// Prompt Box

document.getElementById("promptBtn").addEventListener("click", function () {
    const name = prompt("Enter your name:");

    if (name && name.trim()) {
        document.getElementById("popupOutput").textContent =
            "Welcome, " + name.trim();
    }
});
const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let shoppingCart = {};
let nextOrderId = 101;

// Display Food Menu

function displayMenu(search = "") {
    const foodList = document.getElementById("foodList");

    foodList.innerHTML = "";

    foods.filter(food =>
        food.name.toLowerCase().includes(search.toLowerCase())
    ).forEach(food => {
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
}

// Add Item to Cart

function addToCart(id) {
    if (shoppingCart[id]) {
        shoppingCart[id]++;
    } else {
        shoppingCart[id] = 1;
    }

    displayCart();

    cartElement.dispatchEvent(new Event("itemAdded"));
}

// Increase or Decrease Quantity

function changeQuantity(id, amount) {
    shoppingCart[id] += amount;

    if (shoppingCart[id] <= 0) {
        delete shoppingCart[id];
    }

    displayCart();
}

// Update Quantity Directly

function updateQuantity(id, quantity) {
    quantity = Number(quantity);

    if (Number.isInteger(quantity) && quantity > 0) {
        shoppingCart[id] = quantity;
    }

    displayCart();
}

// Remove Item

function removeItem(id) {
    delete shoppingCart[id];
    displayCart();
}

// Display Cart and Calculate Bill

function displayCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let subtotal = 0;
    cartQuantity = 0;

    foods.forEach(food => {
        const quantity = shoppingCart[food.id];

        if (quantity) {
            const amount = calculateTotal(food.price, quantity);

            subtotal += amount;
            cartQuantity += quantity;

            cartItems.innerHTML += `
                <tr>
                    <td>${food.name}</td>
                    <td>₹${food.price}</td>
                    <td>
                        <button onclick="changeQuantity(${food.id}, -1)">-</button>

                        <input type="number" min="1"
                            style="width:60px"
                            value="${quantity}"
                            onchange="updateQuantity(${food.id}, this.value)">

                        <button onclick="changeQuantity(${food.id}, 1)">+</button>
                    </td>
                    <td>₹${amount}</td>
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
        cartItems.innerHTML = `
            <tr><td colspan="5">Your cart is empty</td></tr>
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

// Search Food Items

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function () {
    displayMenu(this.value);
});

searchInput.addEventListener("keyup", function () {
    displayMenu(this.value);
});

// Place Order

document.getElementById("placeOrderBtn").addEventListener("click", function () {

    if (cartQuantity === 0) {
        alert("Your cart is empty!");
        return;
    }

    const confirmed = confirm("Do you want to place the order?");

    if (!confirmed) {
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

// Initialize Application using IIFE

(function () {
    displayMenu();
    displayCart();
    console.log("Food ordering system initialized");
})();