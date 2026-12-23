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