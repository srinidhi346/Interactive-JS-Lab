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