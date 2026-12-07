/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

/*
  ======= IN PIZZA WORLD ========

  Ahmed is starving and Orderd a pizza 
  Khalid is the delivery man delivering the pizza 
  He has many stops and Ahmed is one of them 
  We are delivering the pizza to Ahmed now

  Join us in this long tiring journey!   

*/

// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName ="Ahmed"
const pizzaFlavor="pepperoni"

// I will avoid using var be initializing here
let stops=["Sara","Ahmed","Mona","Tarek"]

// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel=10
let isPizzaHot=true
let deliveryAddress="Computer Science Ain Shams University Dorm "

console.log("Student Name: ",studentName,"| Type: ",typeof studentName)
console.log("Pizza Flavor: ",pizzaFlavor,"| Type: ",typeof pizzaFlavor)
console.log("Hunger Level: ",hungerLevel,"| Type: ",typeof hungerLevel)
console.log("Is Pizza Hot?! ",isPizzaHot,"| Type: ",typeof isPizzaHot)
console.log("Delivery Address: ",deliveryAddress,"| Type: ",typeof deliveryAddress)
console.log("The Delivery Stops: ",stops,"| Type: ",typeof stops)

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let orderTotal = "85"
let orderWithTip = Number(orderTotal) + 15
orderWithTip+=Number(true)


console.log("Order with extra tip: ",orderWithTip)

// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let pizzaCost= Number(orderTotal)
let tip = 15
let totalBill = pizzaCost + tip

let minutesWaiting = 45 + 15

if(minutesWaiting == 0)
  console.log("No Waiting?!")
else if (minutesWaiting % 2 == 0)
  console.log("Even, So I am waiting even today")
else
  console.log("Odd! , Odd minutes are my favourite")

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

let paren = (2+3)*(4-1) // (5)*(3)=15
let withoutParen = 2 + 3 * 4 - 1 // 2 + (12) - 1 = 14 - 1 = 13

console.log("With Parenthesis: " ,paren)
console.log("Without Parenthesis: " ,withoutParen)

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if(isPizzaHot && hungerLevel > 7)
  console.log("OPEN THE DOOR AND SPRINT")
else if (isPizzaHot && hungerLevel > 5 && hungerLevel < 7 )
  console.log("walk, you have dignity")
else 
  console.log("Order sushi next time")

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

let isBoolean = hungerLevel > 5 
//that is an expression you write that will be checked then tell you if you are right or wrong True|False


if (hungerLevel > 5){ 
  console.log("I am waiting for my boolean condition to do my job")
}
// that is a statement which wait for your expression check to do its own job or action
//  if you are right it performs its job 
// if not then it doesn't belong to its state of work to enter

// ==========================================
// 8️⃣ Strings
// ==========================================

let upperCase = pizzaFlavor.toUpperCase()
let flavorLength = pizzaFlavor.length
let searchingPizza = pizzaFlavor.includes("pepper")

console.log("PIZZA FLAVOR: ",upperCase)
console.log("The Flavor Length: ", flavorLength)
console.log("Is it Pepperoni: ", searchingPizza)

// ==========================================
// 9️⃣ Template Literals
// ==========================================

let RecietInfo = `Order for ${studentName} | Pizza ${pizzaFlavor} | Total: ${totalBill} | Delivers in ${minutesWaiting} minutes`
console.log(RecietInfo)

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["Pepperoni","SeaRanch","Cheese"]
let order = {

  customer:studentName,
  flavor:pizzaFlavor,
  isDelivered: false

}
for (let i = 0; i < stops.length; i++){
  
  if(stops[i] == order.customer)
  isDelivered = true
}


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

// We will see two formats of functions starting with ordinary function going to arrow function
function calculateTotal(price,tips){
  
  return price+tips
}



const calculatingTotal = (price,tips) => { return price+tips }

console.log("Function Summation: ",calculateTotal(85,15))
console.log("Arrow Summation: ",calculatingTotal(85,15))

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

for (let i = 0; i < stops.length; i++){

  if(stops[i] != "Ahmed"){
    console.log(`Delivering to ${stops[i]} ... `)
    continue;
  }
  else{
     console.log(`Delivering to ${stops[i]} ... `)
     break;
  }


}

// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
