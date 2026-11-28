/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

/* VERY VERY BAD to order a pizza AT 2AM btw. */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";
// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "Al-Abasya/Cairo";

console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);
// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let totalPrice = Number("85") + 15 + Number(true);

// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let totalBill = Number("85") + 15;
let minutesWaiting = 45 + 15;
let isEorO = minutesWaiting % 2 == 0;

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

console.log(2 + 3 * 4 - 1); // 13
console.log((2 + 3) * (4 - 1)); // 15

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if (isPizzaHot && hungerLevel > 7) console.log("OPEN THE DOOR AND SPRINT");
else if (hungerLevel > 4 && hungerLevel < 8) console.log("Walk, you have dignity");
else console.log("Order sushi next time");

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

let isHungry = hungerLevel > 5;
if (hungerLevel > 5) {
    console.log("I am Hungry");
}

/*  The Expression produce a boolean value which is stored in a variable,
    the Statement is to control the programme flow.
*/

// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));

// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`========Order Summary==========
Student Name: ${studentName}
Pizza Flavor: ${pizzaFlavor}
Total Bill: ${totalBill}
Minutes Waiting: ${minutesWaiting}
===============================`);

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["Margherita", "Pepperoni", "Vegetarian"];
let order = {
    customer: "Ahmed",
    flavor: "pepperoni",
    isDelivered: false
}

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

//IDK

function calculateTotal(price, tip) {
    return price + tip;
}
let calculateTotalBill = (price, tip) => price + tip;

console.log(calculateTotal(85, 15));
console.log(calculateTotalBill(85, 15));
// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let name of stops) {
    console.log(`Delivering to ${name}...`);
    if (name === "Ahmed") {
        order.isDelivered = true;
        console.log(order);
        break;
    }
}

// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

// sl comment
/*ml comment */

// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
