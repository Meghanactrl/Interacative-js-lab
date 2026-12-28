/* GLOBAL VARIABLES */

const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;
let cart = [];


/* LIBRARY 1: TYPED.JS */

function initializeTyped() {

    if (typeof Typed !== "undefined") {

        new Typed("#typed-text", {
            strings: [
                "Order Your Favourite Food!",
                "Fresh Food, Happy Campus!",
                "Delicious Meals at RGUKT!"
            ],
            typeSpeed: 50,
            backSpeed: 25,
            backDelay: 1300,
            loop: true,
            smartBackspace: true
        });

    } else {
        document.getElementById("typed-text").textContent =
            "Order Your Favourite Food!";
    }
}


/* LIBRARY 2: PARTICLES.JS */

function initializeParticles() {

    if (typeof particlesJS !== "undefined") {

        particlesJS("particles-js", {

            particles: {
                number: {
                    value: 55,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },

                color: {
                    value: "#ffffff"
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.55,
                    random: true
                },

                size: {
                    value: 3,
                    random: true
                },

                line_linked: {
                    enable: true,
                    distance: 140,
                    color: "#8bd5e8",
                    opacity: 0.35,
                    width: 1
                },

                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out"
                }
            },

            interactivity: {
                detect_on: "canvas",

                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },

                    onclick: {
                        enable: true,
                        mode: "push"
                    },

                    resize: true
                },

                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.8
                        }
                    },

                    push: {
                        particles_nb: 4
                    }
                }
            },

            retina_detect: true

        });
    }
}


/* MODULE 1: VARIABLES AND SCOPE */

function exploreScope() {

    var foodItem = "Chicken Biryani";
    let quantity = 2;
    const price = 150;

    function calculateBill() {
        let total = price * quantity;
        return total;
    }

    if (true) {
        let discount = 30;
        const gst = 5;
        console.log(discount, gst);
    }

    function cartDetails() {

        let amount = 500;

        function displayAmount() {
            console.log("Cart Amount:", amount);
        }

        displayAmount();
    }

    cartDetails();

    document.getElementById("scopeResult").innerHTML =
        "Canteen: " + canteenName +
        "<br>Food: " + foodItem +
        "<br>Quantity: " + quantity +
        "<br>Price: ₹" + price +
        "<br>Total Bill: ₹" + calculateBill();

    console.log("Variables and Scope Demonstrated");
}


/* MODULE 2: JAVASCRIPT FUNCTIONS */

function calculateTotal(price, quantity) {
    return price * quantity;
}


/* Function Declaration */

function functionDeclaration() {

    let result = calculateTotal(100, 2);

    document.getElementById("functionResult").innerHTML =
        "Function Declaration: Total = ₹" + result;
}


/* Function Expression */

const calculateGST = function(amount) {
    return amount * 0.05;
};

function functionExpression() {

    let result = calculateGST(500);

    document.getElementById("functionResult").innerHTML =
        "Function Expression: GST = ₹" + result;
}


/* Arrow Function */

const calculateDiscount = (amount) => amount * 0.10;

function arrowFunction() {

    let result = calculateDiscount(500);

    document.getElementById("functionResult").innerHTML =
        "Arrow Function: Discount = ₹" + result;
}


/* Anonymous Function */

function anonymousFunction() {

    document.getElementById("functionResult").innerHTML =
        "Anonymous Function Executed!";

    console.log("Anonymous Function Executed");
}


/* IIFE Function */

function iifeFunction() {

    (function() {
        console.log("Canteen Application Initialized");
    })();

    document.getElementById("functionResult").innerHTML =
        "IIFE Executed Successfully!";
}


/* MODULE 3: JAVASCRIPT EVENTS */


/* Mouse Events */

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {

    document.getElementById("mouseResult").innerHTML =
        "Mouse Click Event Triggered!";

});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.background = "orange";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.background = "#176b87";
});

mouseBtn.addEventListener("dblclick", function() {

    document.getElementById("mouseResult").innerHTML =
        "Double Click Event Triggered!";

});


/* Keyboard Event */

document.getElementById("searchInput")
.addEventListener("keyup", function(event) {

    document.getElementById("keyboardResult").innerHTML =
        "You Pressed: " + event.key;

});


/* Focus and Blur Events */

const studentInput = document.getElementById("studentName");

studentInput.addEventListener("focus", function() {
    studentInput.style.background = "#fff2cc";
});

studentInput.addEventListener("blur", function() {
    studentInput.style.background = "white";
});


/* Form Submit Event */

document.getElementById("testForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formResult").innerHTML =
        "Welcome " + studentInput.value;

});


/* MODULE 4: EVENT HANDLING */


/* Inline Event */

function inlineEvent() {
    alert("Inline Event Executed!");
}


/* DOM Event Property */

document.getElementById("domBtn").onclick = function() {

    document.getElementById("triggerResult").innerHTML =
        "DOM Event Property Executed!";

};


/* Event Listener */

const cartBtn = document.getElementById("cartBtn");

function sampleCartEvent() {

    document.getElementById("triggerResult").innerHTML =
        "Sample Item Added Successfully!";

}

cartBtn.addEventListener("click", sampleCartEvent);


/* Remove Event Listener */

function removeEvent() {

    cartBtn.removeEventListener("click", sampleCartEvent);

    document.getElementById("triggerResult").innerHTML =
        "Event Listener Removed!";

}


/* Automatic Event */

function autoAdd() {
    cartBtn.click();
}


/* Custom Event */

const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("itemAdded", function() {

    document.getElementById("triggerResult").innerHTML =
        "Custom Cart Update Event Triggered!";

});


function generateCustomEvent() {

    const event = new Event("itemAdded");

    cartElement.dispatchEvent(event);

}


/* Custom Order Event */

document.addEventListener("orderPlaced", function(event) {

    console.log("Order ID:", event.detail.orderId);

    console.log("Status:", event.detail.status);

});


/* MODULE 5: POPUP BOXES */


/* Alert Box */

function showAlert() {
    alert("Welcome to RGUKT Campus Canteen!");
}


/* Confirm Box */

function confirmOrder() {

    let result = confirm("Do you want to place the order?");

    if (result) {
        alert("Order Confirmed!");
    } else {
        alert("Order Cancelled!");
    }

}


/* Prompt Box */

function getCustomerName() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("popupResult").innerHTML =
            "Welcome, " + customerName + "!";

    } else {

        document.getElementById("popupResult").innerHTML =
            "Name was not entered.";

    }

}


/* MODULE 6: FOOD MENU AND SHOPPING CART */


/* Food Details with Images */

const foods = [

    {
        name: "Chicken Fried Rice",
        price: 60,
        image: "images/chicken fried rice.webp"
    },

    {
        name: "Chicken Noodles",
        price: 60,
        image: "images/Sticky-Garlic-Chicken-Noodles.jpg"
    },

    {
        name: "Fry Biryani",
        price: 120,
        image: "images/boneless-chicken-fry-biryani-recipe.jpg"
    },

    {
        name: "Ramboo Biryani",
        price: 150,
        image: "images/Ramboo biryani.webp"
    },

    {
        name: "Egg Rice",
        price: 50,
        image: "images/Egg-Fried-Rice.jpeg"
    },

    {
        name: "Veg Fried Rice",
        price: 40,
        image: "images/veg-fried-rice-recipe.jpg"
    },

    {
        name: "Veg Noodles",
        price: 40,
        image: "images/vegetable-noodles.jpg"
    },

    {
        name: "Masala Dosa",
        price: 30,
        image: "images/Masala dosa.jpg"
    },

    {
        name: "Chicken Dosa",
        price: 50,
        image: "images/chicken dosa.jpg"
    },

    {
        name: "Bread Omlette",
        price: 50,
        image: "images/bread omelette.jpg"
    }

];


/* LIBRARY 3: VANILLA TILT.JS */

function applyTiltEffect() {

    if (typeof VanillaTilt !== "undefined") {

        const cards = document.querySelectorAll(".food-card");

        VanillaTilt.init(cards, {

            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.25,
            scale: 1.03

        });

    }

}


/* DISPLAY FOOD ITEMS WITH IMAGES */

function displayFoods(items) {

    const container = document.getElementById("foodContainer");

    /* Remove old cards */

    container.innerHTML = "";

    items.forEach(function(food) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <div class="food-image-container">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                    class="food-image"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

            </div>

            <div class="food-details">

                <h3>${food.name}</h3>

                <p class="food-price">
                    Price: ₹${food.price}
                </p>

                <button type="button">
                    Add to Cart
                </button>

            </div>

        `;

        /* Add to Cart Button */

        card.querySelector("button")
        .addEventListener("click", function() {

            addToCart(food);

        });

        container.appendChild(card);

    });

    /* Apply 3D Effect */

    applyTiltEffect();

}


/* ADD FOOD TO CART */

function addToCart(food) {

    let existingItem = cart.find(function(item) {
        return item.name === food.name;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: food.name,
            price: food.price,
            quantity: 1

        });

    }

    displayCart();

    document.getElementById("cartItems")
    .dispatchEvent(new Event("itemAdded"));

}


/* DISPLAY CART ITEMS */

function displayCart() {

    const container = document.getElementById("cartItems");

    container.innerHTML = "";

    cart.forEach(function(item, index) {

        let itemSubtotal = item.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>

                <strong>${item.name}</strong><br>

                Price: ₹${item.price}<br>

                Quantity: ${item.quantity}<br>

                Subtotal: ₹${itemSubtotal}

            </div>

            <div>

                <button class="decrease" type="button">-</button>

                <button class="increase" type="button">+</button>

                <button class="remove" type="button">Remove</button>

            </div>

        `;


        /* Decrease Quantity */

        div.querySelector(".decrease")
        .addEventListener("click", function() {

            changeQuantity(index, -1);

        });


        /* Increase Quantity */

        div.querySelector(".increase")
        .addEventListener("click", function() {

            changeQuantity(index, 1);

        });


        /* Remove Item */

        div.querySelector(".remove")
        .addEventListener("click", function() {

            removeItem(index);

        });

        container.appendChild(div);

    });

    calculateBill();

}


/* CHANGE QUANTITY */

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    displayCart();

}


/* REMOVE CART ITEM */

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}


/* CALCULATE BILL */

function calculateBill() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });

    let gst = subtotal * gstRate;

    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("total").innerText =
        finalTotal.toFixed(2);

}


/* PLACE ORDER */

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let confirmResult = confirm("Do you want to place this order?");

    if (confirmResult) {

        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {

            alert("Please enter your name. Order not placed.");

            return;

        }

        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {

                orderId: Date.now(),

                status: "Success"

            }

        });

        document.dispatchEvent(orderEvent);

        alert(
            "Thank you " + customerName +
            "! Your order placed successfully."
        );

        cart = [];

        displayCart();

    }

}


/* CLEAR CART */

function clearCart() {

    cart = [];

    displayCart();

}


/* SEARCH FOOD ITEMS */

document.getElementById("foodSearch")
.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let filteredFoods = foods.filter(function(food) {

        return food.name.toLowerCase().includes(searchValue);

    });

    displayFoods(filteredFoods);

});


/* INITIALIZE APPLICATION */

(function() {

    console.log(canteenName + " Initialized");

    initializeTyped();

    initializeParticles();

    displayFoods(foods);

    displayCart();

})();
