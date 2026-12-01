/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let customerLocation="Computer Science dorm";
let customerName="Ahmed";
let customerNumber="01125892014";

let deliveryName="Khalid";
let deliveryNumber="01022558948";

let price=150;
const deliveryfees="25";

let gpsActive=false;
let orderTime="2 Am";
let currentTime="3 Am";
const minsToFrisbee="30";

// ==========================================
// 2️⃣ Data Types
// ==========================================
console.log("Customer Location: ",customerLocation,"Type: ",typeof customerLocation);
console.log("Customer Name: ",customerName,"Type: ",typeof customerName);
console.log("Customer Number: ",customerNumber,"Type: ",typeof customerNumber );

console.log("Delivery Name: ",deliveryName,"Type: ",typeof deliveryName);
console.log("Delivery Number: ",deliveryNumber,"Type: ",typeof deliveryNumber);

console.log("Price: ",price,"Type: ",typeof price);
console.log("Delivery Fees: ",deliveryfees,"Type: ",typeof deliveryfees);

console.log("GPS Status: ",gpsActive,"Type: ",typeof gpsActive);
console.log("Order Time: ",orderTime,"Type: ",typeof orderTime);
console.log("Current Time: ",currentTime,"Type: ",typeof currentTime);
console.log("Minutes to be Frisbee: ",minsToFrisbee,"Type: ",typeof minsToFrisbee );

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let orderHour = Number(orderTime.slice(0, orderTime.indexOf(" ")));
let currentHour = Number(currentTime.slice(0, currentTime.indexOf(" ")));
let hoursTaken = currentHour - orderHour;
console.log("Hours Taken:", hoursTaken);

let totalPriceConverted = Number(deliveryFees) + price;
let totalPriceCoerced = deliveryFees + price;
console.log("Total Price (converted):", totalPriceConverted);
console.log("Total Price (coerced with +):", totalPriceCoerced);

let remainingMinutes = minsToFrisbee - hoursTaken * 60;
console.log("Remaining Minutes before Frisbee:", remainingMinutes);

// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let minutesElapsed = hoursTaken * 60;
let minutesLeft = Number(minsToFrisbee) - minutesElapsed;
let tip = 20;
let finalBill = price + Number(deliveryFees) + tip;
let isLate = minutesLeft <= 0;

console.log("Minutes Elapsed:", minutesElapsed);
console.log("Minutes Left:", minutesLeft);
console.log("Final Bill with Tip:", finalBill);
console.log("Is Pizza Late|Frisbee?:", isLate);

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let Parens = (Number(minsToFrisbee) - hoursTaken) * 60;
let withoutParens = Number(minsToFrisbee) - hoursTaken * 60;

console.log("Precedence with parens ((minsToFrisbee - hoursTaken) * 60):", Parens);
console.log("Precedence without parens (minsToFrisbee - hoursTaken * 60):", withoutParens);

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if (minutesLeft > 0 && gpsActive) {
  console.log("Khaled is on the way with a hot pizza.");
} else if (minutesLeft > 0 && !gpsActive) {
  console.log(
    `GPS is down, so ${deliveryName} must call ${customerName} at ${customerNumber} with ${minutesLeft} mins left!`
  );
} else {
  console.log(
    `Disaster! ${Math.abs(minutesLeft)} minutes past the limit—the pizza has turned into a frisbee!`
  );
}

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
const statusSummary = minutesLeft <= 0 ? "Frisbee Alert" : "Yummy Hot!";

console.log("Status Summary:", statusSummary);

// ==========================================
// 8️⃣ Strings
// ==========================================
let rawLandmark = "   Main Gate near CS Dorm   ";
let cleanLandmark = rawLandmark.trim();

console.log("Trimmed Landmark:", `"${cleanLandmark}"`);
console.log("Uppercase Customer:", customerName.toUpperCase());
console.log("Includes 'dorm'?:", customerLocation.toLowerCase().includes("dorm"));
console.log("First digit of customer number:", customerNumber.charAt(0));

// ==========================================
// 9️⃣ Template Literals
// ==========================================
let dispatchNote = `Order for ${customerName} (${customerNumber}) to "${customerLocation}"
placed at ${orderTime}, checked at ${currentTime} (${minutesElapsed} mins elapsed).
GPS Active: ${gpsActive} | Time Left: ${minutesLeft} mins | Total: ${finalBill} EGP.`;

console.log(dispatchNote);

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let checkpoints = ["Restaurant", "Campus Gate", "Engineering Building", customerLocation];
checkpoints.push("Dorm Entrance");

let deliveryOrder = {
  customer: {
    name: customerName,
    number: customerNumber,
    location: customerLocation,
  },

  driver: {
    name: deliveryName,
    number: deliveryNumber,
    gpsActive: gpsActive,
  },

  pricing: {
    pizzaPrice: price,
    deliveryFees: Number(deliveryFees),
    total: finalBill,
  },

  checkpoints: checkpoints,
  isFrisbee: minutesLeft <= 0,
};

console.log("First Checkpoint:", checkpoints[0], "| Total Checkpoints:", checkpoints.length);
console.log("Delivery Order Object:", deliveryOrder);

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
function calcMinutesRemaining(limitMinutes, elapsedMins) {
  return limitMinutes - elapsedMins;
}

const formatDeliveryStatus = (minsRemaining, driver, customer) => {
  if (minsRemaining > 0) {
    return `${driver} has ${minsRemaining} minute(s) to reach ${customer}.`;
  }
  return `${driver} missed the window by ${Math.abs(minsRemaining)} minute(s) — frisbee time!`;
};

console.log(formatDeliveryStatus(calcMinutesRemaining(30, minutesElapsed), deliveryName, customerName));

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
for (let i = 0; i < checkpoints.length; i++) {
  console.log(`Stop ${i + 1}: ${checkpoints[i]}`);
}

let searchAttempts = 0;

while (!gpsActive && searchAttempts < 3) {
  searchAttempts++;
  console.log(`GPS offline — checking backup route #${searchAttempts}...`);
}

// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================
//Let Order Time and Current Time and Time To Frisbee string to show conversion and coercion
//Use abs to get as time is always positive and maybe the delivery is too late son the calculation turns negative
//Use Summary to show that is the pizza is hot or is it frisbee now

// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
