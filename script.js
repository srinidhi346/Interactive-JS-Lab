const gstRate = 0.05;
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let shoppingCart = {};
let cartQuantity = 0;
let currentBill = 0;
let nextOrderId = 101;
let billCounter = null;
let successAnimation = null;

const cartElement = document.getElementById("cartItems");
const searchInput = document.getElementById("search");

function calculateTotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function (amount) {
    return amount * gstRate;
};

const calculateDiscount = (amount) => amount * 0.10;

function motionEnabled() {
    return !motionPreference.matches;
}

// A failed library must not stop the canteen application.
function runEffect(name, callback) {
    try {
        callback();
        return true;
    } catch (error) {
        console.warn(name + " could not start:", error.message);
        return false;
    }
}

// 3. Vanilla Tilt.js
function applyFoodTilt() {
    if (!motionEnabled() || typeof VanillaTilt === "undefined" ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    runEffect("Vanilla Tilt", function () {
        VanillaTilt.init(document.querySelectorAll(".food-card"), {
            max: 8,
            speed: 400,
            scale: 1.02,
            glare: false,
            gyroscope: false
        });
    });
}

function displayMenu(search = "") {
    const foodList = document.getElementById("foodList");
    const matchingFoods = foods.filter(food =>
        food.name.toLowerCase().includes(search.trim().toLowerCase())
    );

    foodList.querySelectorAll(".food-card").forEach(card => {
        if (card.vanillaTilt) card.vanillaTilt.destroy();
    });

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

    applyFoodTilt();
}

function addToCart(id) {
    if (!foods.some(food => food.id === id)) return;

    shoppingCart[id] = (shoppingCart[id] || 0) + 1;
    displayCart();
    cartElement.dispatchEvent(new Event("itemAdded"));
}

function changeQuantity(id, amount) {
    if (!shoppingCart[id]) return;

    shoppingCart[id] += amount;

    if (shoppingCart[id] <= 0) {
        delete shoppingCart[id];
    }

    displayCart();
}

function updateQuantity(id, quantity) {
    quantity = Number(quantity);

    if (shoppingCart[id] && Number.isSafeInteger(quantity) && quantity > 0) {
        shoppingCart[id] = quantity;
    }

    displayCart();
}

function removeItem(id) {
    delete shoppingCart[id];
    displayCart();
}

// 7. CountUp.js - animated final bill
function updateBillDisplay(amount) {
    const total = document.getElementById("total");
    const previousBill = currentBill;
    currentBill = amount;

    const CountUpClass = window.countUp && window.countUp.CountUp
        ? window.countUp.CountUp
        : window.CountUp;

    if (motionEnabled() && typeof CountUpClass === "function") {
        const started = runEffect("CountUp", function () {
            if (billCounter) {
                billCounter.update(amount);
            } else {
                billCounter = new CountUpClass(total, amount, {
                    startVal: previousBill,
                    duration: 0.45,
                    decimalPlaces: 2,
                    prefix: "₹",
                    useGrouping: false
                });

                if (billCounter.error) throw new Error(billCounter.error);
                billCounter.start();
            }
        });

        if (started) return;
    }

    if (billCounter) {
        runEffect("CountUp reset", function () { billCounter.reset(); });
        billCounter = null;
    }

    total.textContent = "₹" + amount.toFixed(2);
}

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
                        <button aria-label="Decrease ${food.name} quantity"
                                onclick="changeQuantity(${food.id}, -1)">-</button>
                        <input type="number" min="1" class="quantity-input"
                               value="${quantity}" aria-label="${food.name} quantity"
                               onchange="updateQuantity(${food.id}, this.value)">
                        <button aria-label="Increase ${food.name} quantity"
                                onclick="changeQuantity(${food.id}, 1)">+</button>
                    </td>
                    <td>₹${amount.toFixed(2)}</td>
                    <td>
                        <button aria-label="Remove ${food.name}" onclick="removeItem(${food.id})">Remove</button>
                    </td>
                </tr>
            `;
        }
    });

    if (cartQuantity === 0) {
        cartElement.innerHTML = '<tr><td colspan="5">Your cart is empty</td></tr>';
    }

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const finalBill = Math.round((subtotal + gst - discount) * 100) / 100;

    document.getElementById("cartCount").textContent = cartQuantity;
    document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
    document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
    document.getElementById("discount").textContent = "₹" + discount.toFixed(2);

    updateBillDisplay(finalBill);
}

searchInput.addEventListener("input", function () {
    displayMenu(this.value);
});

// 4. GSAP - cart update
cartElement.addEventListener("itemAdded", function () {
    console.log("Cart updated");

    if (motionEnabled() && typeof gsap !== "undefined") {
        runEffect("GSAP", function () {
            gsap.fromTo(".bill", { scale: 1.025 }, {
                scale: 1,
                duration: 0.4,
                ease: "power1.out",
                overwrite: true
            });
        });
    }
});

// 6. Lottie Web - original check-mark animation, embedded as JSON.
function getSuccessAnimationData() {
    const constant = value => ({ a: 0, k: value });

    const transform = {
        ty: "tr",
        p: constant([0, 0]),
        a: constant([0, 0]),
        s: constant([100, 100]),
        r: constant(0),
        o: constant(100),
        sk: constant(0),
        sa: constant(0)
    };

    function layer(index, name, shapes, scale, startFrame = 0) {
        return {
            ddd: 0, ind: index, ty: 4, nm: name, sr: 1,
            ks: {
                o: constant(100),
                r: constant(0),
                p: constant([40, 40, 0]),
                a: constant([0, 0, 0]),
                s: scale
            },
            ao: 0, shapes: shapes, ip: startFrame, op: 40, st: 0, bm: 0
        };
    }

    function scaleIn(startFrame, endFrame) {
        return {
            a: 1,
            k: [
                {
                    t: startFrame, s: [0, 0, 100], e: [100, 100, 100],
                    i: { x: 0.65, y: 1 }, o: { x: 0.25, y: 0 }
                },
                { t: endFrame, s: [100, 100, 100] }
            ]
        };
    }

    const check = {
        ty: "gr", nm: "Check mark", it: [
            {
                ty: "sh", nm: "Check path", ks: constant({
                    i: [[0, 0], [0, 0], [0, 0]],
                    o: [[0, 0], [0, 0], [0, 0]],
                    v: [[-15, 0], [-5, 11], [16, -12]],
                    c: false
                })
            },
            {
                ty: "st", c: constant([1, 1, 1, 1]),
                o: constant(100), w: constant(5), lc: 2, lj: 2
            },
            transform
        ]
    };

    const circle = {
        ty: "gr", nm: "Green circle", it: [
            { ty: "el", p: constant([0, 0]), s: constant([68, 68]), d: 1 },
            { ty: "fl", c: constant([0.196, 0.451, 0.294, 1]), o: constant(100), r: 1 },
            transform
        ]
    };

    return {
        v: "5.7.4", fr: 30, ip: 0, op: 40, w: 80, h: 80,
        nm: "Order success", ddd: 0, assets: [],
        layers: [
            layer(1, "Check mark", [check], scaleIn(9, 24), 9),
            layer(2, "Circle", [circle], scaleIn(0, 14))
        ]
    };
}

function showSuccessAnimation() {
    if (!motionEnabled() || typeof lottie === "undefined") return;

    const container = document.getElementById("successAnimation");

    const started = runEffect("Lottie", function () {
        if (successAnimation) successAnimation.destroy();
        container.hidden = false;

        successAnimation = lottie.loadAnimation({
            container: container,
            renderer: "svg",
            loop: false,
            autoplay: true,
            animationData: getSuccessAnimationData()
        });
    });

    if (!started) container.hidden = true;
}

document.addEventListener("orderPlaced", function (event) {
    console.log("Order placed:", event.detail);
    showSuccessAnimation();
});

document.getElementById("placeOrderBtn").addEventListener("click", function () {
    if (cartQuantity === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!confirm("Do you want to place the order?")) return;

    const customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) return;

    const orderId = nextOrderId++;
    // Use the exact bill, not a partially animated CountUp value.
    const bill = "₹" + currentBill.toFixed(2);

    document.getElementById("orderStatus").textContent =
        "Order #" + orderId + " placed by " + customerName.trim() +
        " | Bill: " + bill;

    alert("Order placed successfully! Thank you, " + customerName.trim());

    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: { orderId: orderId, status: "Success" }
    }));

    shoppingCart = {};
    displayCart();
});

// 2. Particles.js - subtle animated background
function startParticles() {
    const dots = document.getElementById("particles-js");

    if (!motionEnabled() || typeof particlesJS !== "function") {
        dots.hidden = true;
        return;
    }

    const started = runEffect("Particles.js", function () {
        particlesJS("particles-js", {
            particles: {
                number: { value: 35 },
                color: { value: "#32734b" },
                shape: { type: "circle" },
                opacity: { value: 0.35 },
                size: { value: 3 },
                line_linked: { enable: false },
                move: { enable: true, speed: 1 }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                }
            },
            retina_detect: true
        });
    });

    if (!started) dots.hidden = true;
}

// Initialize the optional visual effects.
function initializeAnimations() {
    if (!motionEnabled()) {
        document.getElementById("particles-js").hidden = true;
        return;
    }

    // 1. Typewriter.js - main welcome text
    if (typeof Typewriter !== "undefined") {
        runEffect("Typewriter.js", function () {
            const writer = new Typewriter(document.getElementById("welcomeText"), {
                delay: 55,
                loop: false,
                cursor: ""
            });
            writer.typeString("Welcome to RGUKT Canteen!").start();
        });
    }

    startParticles();

    // 5. AOS - menu section
    if (typeof AOS !== "undefined") {
        const menu = document.getElementById("menu");
        const started = runEffect("AOS", function () {
            menu.setAttribute("data-aos", "fade-up");
            AOS.init({ duration: 500, offset: 30, once: true });
        });
        if (!started) menu.removeAttribute("data-aos");
    }
}

// Initialize the core application before optional animations.
(function () {
    displayMenu();
    displayCart();
    initializeAnimations();
    console.log("Canteen ordering system initialized");
})();