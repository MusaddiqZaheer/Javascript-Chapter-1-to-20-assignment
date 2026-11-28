// Chapter-1 Alert
alert("Welcome to JavaScript!");

// Chapter-2 Variable for string
var greeting = "Hello, user!";
alert(greeting);

// Chapter-3 Variable for number
var userage = 20;
var futureage = userage + 5;
alert(futureage);

// Chapter-4 Variable names
var Username = "TABRAIZ";
var age1 = 25;
var $price = 100;
console.log(Username, age1, $price);

// Chapter-5 Math expressions
var a = 8;
var b = 2;

alert("Addition = " + (a + b));
alert("Subtraction = " + (a - b));
alert("Multiplication = " + (a * b));
alert("Division = " + (a / b));
alert("Modulus = " + (a % b));

// Chapter-6 Increment / Decrement
var num = 10;
alert("num++ = " + (num++));
alert("--num = " + (--num));

// Chapter-7 Parentheses
var result1 = (2 + 3) * 4;
var result2 = 2 + 3 * 4;
console.log(result1, result2);

// Chapter-8 String concatenation
var username = "alex";
alert("hello, " + username + "!");

// Chapter-9 Prompt
var userName = prompt("Please enter your name:");
alert("Hello, " + userName + "!");

// Chapter-10 If statement
var password = prompt("Enter your password:");
if (password === "letmein") {
    alert("Access granted");
} else {
    alert("Access denied");
}

// Chapter-11 Comparison
var num1 = 10;
var num2 = 5;
alert(num1 > num2);
alert(num1 < num2);
alert(num1 === num2);
alert(num1 !== num2);

// Chapter-12 Guess number
var correctNumber = 7;
var userGuess = parseInt(prompt("Guess a number 1–10"));

if (userGuess < correctNumber) {
    alert("Too low");
} else if (userGuess > correctNumber) {
    alert("Too high");
} else {
    alert("Correct!");
}

// Chapter-13 Logical AND
var age = 20;
var hasID = true;

if (age > 18 && hasID) {
    alert("You may enter");
} else {
    alert("You may not enter");
}

// Chapter-14 Nested if
var loginUser = prompt("Enter username:");
if (loginUser === "admin") {
    var loginPass = prompt("Enter password:");
    if (loginPass === "1234") {
        alert("Login successful");
    } else {
        alert("Incorrect password");
    }
} else {
    alert("Username not found");
}

// Chapter-15 Array
var fruits = ["Apple", "Banana", "Cherry", "Date", "Mango"];
alert(fruits[2]);

// Chapter-16 Push & Shift
fruits.push("Kiwi");
fruits.shift();
console.log(fruits);

// Chapter-17 Splice
fruits.splice(1, 1, "Peach", "Plum");
console.log(fruits);

// Chapter-18 For loop
for (var i = 0; i < fruits.length; i++) {
    alert(fruits[i]);
}

// Chapter-19 Search with flag
var searchFruit = prompt("Enter fruit name:").toLowerCase();
var found = false;

for (var i = 0; i < fruits.length; i++) {
    if (fruits[i].toLowerCase() === searchFruit) {
        found = true;
        break;
    }
}

alert(found ? "Found" : "Not Found");

// Chapter-20 Nested loop
var firstNames = ["cool", "fast", "big"];
var lastNames = ["bear", "tiger", "lion"];

for (var i = 0; i < firstNames.length; i++) {
    for (var j = 0; j < lastNames.length; j++) {
        console.log(firstNames[i] + " " + lastNames[j]);
    }
}