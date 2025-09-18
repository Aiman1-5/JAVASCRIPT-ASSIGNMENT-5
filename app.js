var userInput = prompt("Enter a positive number:");
var number = parseFloat(userInput);
var roundOffValue = Math.round(number);
var floorValue = Math.floor(number);
var ceilValue = Math.ceil(number);
document.write("<h1>Number Details:</h1>");
document.write("<p><b>Number:</b> " + number + "</p>");
document.write("<p><b>Round off value:</b> " + roundOffValue + "</p>");
document.write("<p><b>Floor value:</b> " + floorValue + "</p>");
document.write("<p><b>Ceil value:</b> " + ceilValue + "</p>");


var userInput = prompt("Enter a negative floating-point number:");
var number = parseFloat(userInput);
var roundedNumber = Math.round(number);
var floorNumber = Math.floor(number);
var ceilNumber = Math.ceil(number);
document.write("<h1>Negative Floating Point Number Analysis</h1>");
document.write("<p>a. Original Number: " + number + "</p>");
document.write("<p>b. Rounded Value: " + roundedNumber + "</p>");
document.write("<p>c. Floor Value: " + floorNumber + "</p>");
document.write("<p>d. Ceil Value: " + ceilNumber + "</p>");


var randomNumber = Math.floor(Math.random() * 6) + 1;
document.write("random dice value: " + randomNumber);


// Using 'var' instead of 'let' as requested
var coinTossResult;
var randomNumber = Math.random();

if (randomNumber < 0.5) {
    coinTossResult = "Heads";
} else {
    coinTossResult = "Tails";
}

document.write("<h1>Coin Toss Result:</h1>");
document.write("<p>random coin value: " + coinTossResult + "</p>");


// Generate a random number between 1 and 100
var randomNumber = Math.floor(Math.random() * 100) + 1;
// Display the random number in the browser
document.body.innerHTML += "random number between 1 and 100: " + randomNumber;


var userInput = prompt("Enter your weight in kilograms:");
var weight;

// Remove non-numeric characters and convert to a float
if (userInput) {
    weight = parseFloat(userInput.replace(/[^0-9.]/g, ''));
} else {
    weight = 0; // Default or error handling for no input
}
// Display the result in the browser
if (weight) {
    document.write("The weight of user is " + weight + " kilograms");
} else {
    document.write("Invalid weight entered.");
}

var secretNumber = Math.floor(Math.random() * 10) + 1;
var userInput = prompt("Enter a number between 1 and 10:");
var userGuess = parseInt(userInput);
if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the secret number!");
} else {
    alert("Sorry, the secret number was " + secretNumber + ". Try again!");
}




