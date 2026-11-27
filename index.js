// 1. Personalized Greeting//
//var user = window.prompt("Enter your name")
//var age = +window.prompt("Enter your age")
//console.log("Hello " + user + "! You are " + age + "  years old and you were born around " + (2026 - age));

//**************************//

//2. Currency Converter//
//var egp =Number(window.prompt("Enter your egp"))
//var usd = egp / 47.22
//var eur = egp / 54.35
//var gbp = egp /61.95
//console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP")

//***************************//

//3.Even or Odd Checker//
//var user = Number(window.prompt("Enter your number"))
//if (user % 2 === 0) {
//console.log(user + " is an even number")
//} else {
//console.log(user + " is an odd number")
//}

//**************************//

//4.Time of Day Greeting//
//var hour = Number(window.prompt("Enter your hour"))
//if (hour >= 0 && hour <= 11) {
//console.log("Good morning!");
//}
//else if (hour >= 12 && hour <= 17) {
//console.log("Good afternoon!");
//}
//else if (hour >= 18 && hour <= 23){
//console.log("Good evening!");
//}

//*************************//

//5.Average Score Calculator//
//var score1 = Number(window.prompt("Enter score1"))
// var score2 = Number(window.prompt("Enter score2"))
// var score3 = Number(window.prompt("Enter score3"))
// var average = (score1 + score2 + score3) / 3
// if (average >= 50) {
// console.log("Average: " + average.toFixed(2) + ", Status: Pass")
// } else {
// console.log("Average: " + average.toFixed(2) + ", Status: Fail")
// }

//***************************//

//6.Simple Calculator//
// var num1 =Number(window.prompt("Enter first number"))
// var num2 =Number(window.prompt("Enter second number"))
// var operators =window.prompt("Enter operators (+, -, *, /)")
// switch (operators) {
// case "+":
// console.log(`${num1} + ${num2} = ${num1 + num2}`);
// break;
// case "-":
// console.log(`${num1} - ${num2} = ${num1 - num2}`);
// break;
// case "*":
// console.log(`${num1} * ${num2} = ${num1 * num2}`);
// break;
// case"/":
// console.log(`${num1} / ${num2} = ${num1 / num2}`);
// break;
// }

//**************************//

//7.Multiplication Table//

// var user =Number(window.prompt("Enter number"))
// for (var x = 1; x <=10; x++) {
// console.log(`${user} x ${x} = ${user * x}\n`)
// }

//*************************//

//8.Even Numbers Printer//
// for (var x =2; x <= 10; x+=2) {
// console.log(x)
// }

// *************************//

//9.Factorial Calculator//
// var result =1
// for (var x = 1; x<=5; x++) {
// result = result * x
// }
// console.log(result)

//***************************//

//10.Smallest Integer Finder//
// var n = 1
// while (n * n <= 50) {
// n++
// }
// console.log(n)

//************************* *//

//11.Value Swapper//
// var num1 = Number(window.prompt("enter first number"))
// var num2 = Number(window.prompt("enter second number"))
// num1 = num1 + num2
// num2 = num1 - num2
// num1 = num1 -num2
// console.log(`After Swapping: num1=${num1}, num2=${num2}`)

//************************ *//

//12.Movie Access Checker//
// var age = Number(window.prompt("Enter your age"))
// var ticket = window.prompt("Enter hasTicket")
// var hasTicket = ticket === "yes"
// if (age >= 18 || hasTicket){
// console.log("Access granted: true")
// }
// else{
// console.log("Access granted: false")
// }

//*************************************** *//

//13.Largest Number Finder//
// var num1 = Number(prompt("Enter number"))
// var num2 = Number(prompt("Enter number"))
// var num3 = Number(prompt("Enter number"))

// if (num1 > num2) {
//   if (num1 > num3) {
//     console.log("Largest number is: " + num1)
//   } else {
//     console.log("Largest number is: " + num3)
//   }
// } else {
//   if (num2 > num3) {
//     console.log("Largest number is: " + num2)
//   } else {
//     console.log("Largest number is: " + num3)
//   }
// }

//***************************** *//

//14.Salary Calculator//
// var hours = Number(prompt("Enter Hours"))
// var rate = Number(prompt("Enter Rate"))

// if (hours > 40) {
//   var regular = 40 * rate
//   var overtime = (hours - 40) * rate * 1.5
//   var total = regular + overtime
//   console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total)
// } else {
//   var regular = hours * rate
//   console.log("Regular: $" + regular + ", Overtime: $0, Total: $" + regular)
// }

//************************* *//

//15.BMI Calculator//
// var weight = Number(prompt("Enter Weight"))
// var height = Number(prompt("Enter Height"))
// var bmi = weight / (height * height)

// if (bmi < 18.5) {
//   console.log("BMI: " + bmi.toFixed(2) + " - Underweight")
// } else if (bmi < 25) {
//   console.log("BMI: " + bmi.toFixed(2) + " - Normal weight")
// } else if (bmi < 30) {
//   console.log("BMI: " + bmi.toFixed(2) + " - Overweight")
// } else {
//   console.log("BMI: " + bmi.toFixed(2) + " - Obese")
// }

//******************** *//

//16.Shopping Cart Total//
// var amount =Number(prompt("Enter number"))
// var tax = (amount * 0.1)
// var discount = 0 
// if (amount > 100) {
// discount = amount * 0.05
// }
// var final = amount + tax - discount
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final)

//************************** *//

//17.ATM Simulator//
// var operation = Number(prompt("Enter operation"));
// var amount = 0;
// if (operation === 2 || operation === 3) {
//   amount = Number(prompt("Enter amount"));
// }
// var currentBalance = Number(prompt("Enter current balance"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;
//   case 2:
//     var newBalance = currentBalance - amount;
//     console.log("Withdrew $" + amount + ". New balance: $" + newBalance);
//     break;
//   case 3:
//     var newBalance = currentBalance + amount;
//     console.log("Deposited $" + amount + ". New balance: $" + newBalance);
//     break;
// }

//****************************** *//

//18.FizzBuzz//
// var result = ""
// for (var x = 1; x <= 100; x++) {
//   if (x % 3 === 0 && x % 5 === 0) {
//     result += "FizzBuzz "
//   } else if (x % 3 === 0) {
//     result += "Fizz "
//   } else if (x % 5 === 0) {
//     result += "Buzz "
//   } else {
//     result += x + " "
//   }
// }
// console.log(result)

//***************************** *//

//19.Star Pattern Printer//
// var rows = Number(prompt("Enter rows"))
// var result = ""

// for (var i = 1; i <= rows; i++) {
//   var line = ""
//   for (var j = 1; j <= i; j++) {
//     line += "*"
//   }
//   result += line + "\n"
// }

// console.log(result)

//*********************** *//

//20.Right Triangle Pattern Printer//
// let rows = Number(prompt("Enter number of rows:"));
// let pattern = "";

// for (let i = 1; i <= rows; i++) {
//   let spaces = " ".repeat(rows - i);
//   let stars = "*".repeat(i);
//   pattern += spaces + stars;
//   if (i < rows) {
//     pattern += "\n";
//   }
// }

// console.log(pattern);

//************************* *//
