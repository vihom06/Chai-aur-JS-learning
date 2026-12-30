// =====================================================
// 1. PARAMETERS AND ARGUMENTS
//
// Parameters:
// These are variables written inside the parentheses
// when defining a function.
//
// Arguments:
// These are the actual values passed when calling a function.
//
// Example:

function addNumbers(num1, num2) {  // num1 and num2 are parameters
    console.log(num1 + num2);
}

addNumbers(5, 10); // 5 and 10 are arguments

// Output: 15


// =====================================================
// 2. REST OPERATOR (...)
// 
// When the number of arguments is not confirmed,
// the rest operator allows a function to accept multiple
// arguments and collect them into a single array.
//
// Example:

function calculateCartPrice(...prices) {
    return prices;
}

console.log(calculateCartPrice(100, 200, 300, 400));

// Output: [100, 200, 300, 400]


// =====================================================
// 3. REST OPERATOR AND SPREAD OPERATOR
//
// Both use the same three dots (...), but their purposes differ.
//
// Rest:
// Collects multiple values into a single array.
//
// Spread:
// Expands an array or iterable into individual values.
//
// Example:

// Rest:
function showNumbers(...numbers) {
    console.log(numbers);
}

showNumbers(10, 20, 30);

// Output: [10, 20, 30]


// Spread:
const numbers = [10, 20, 30];

console.log(...numbers);

// Output: 10 20 30


// =====================================================
// 4. THIS KEYWORD INSIDE AN OBJECT METHOD
//
// "this" refers to the object that calls the method.
//
// Example:

const user = {
    userName: "vikram",
    price: 999,

    welcomeGreet: function() {
        console.log(`${this.userName}, welcome here`);
        console.log(this);
    }
};

user.welcomeGreet();

// Output:
// vikram, welcome here
// { userName: 'vikram', price: 999, welcomeGreet: [Function] }


// =====================================================
// 5. CHANGING OBJECT PROPERTY VALUES
//
// Object properties can be updated after object creation.
// When the method is called again, "this" accesses the
// updated property value.
//
// Example:

user.userName = "sam";

user.welcomeGreet();

// Output:
// sam, welcome here
// { userName: 'sam', price: 999, welcomeGreet: [Function] }


// =====================================================
// 6. THIS AT THE GLOBAL LEVEL
//
// The value of "this" depends on the JavaScript environment.
//
// Browser normal script:
// this -> window
//
// Node.js CommonJS:
// this -> {}
//
// ES module:
// this -> undefined
//
// Example:

console.log(this);


// =====================================================
// 7. ARROW FUNCTIONS
//
// Normal function declaration:
// function functionName() {}
//
// Arrow function declaration:
// () => {}
//
// Arrow functions provide a shorter way to write functions.
//
// Example:

function normalFunction() {
    console.log("Normal Function");
}

const arrowFunction = () => {
    console.log("Arrow Function");
};

normalFunction();
arrowFunction();

// Output:
// Normal Function
// Arrow Function


// =====================================================
// 8. ARROW FUNCTION WITH PARAMETERS
//
// Parameters are written inside the parentheses.
// The arrow (=>) separates parameters from the function body.
//
// Example:

const add = (num1, num2) => {
    return num1 + num2;
};

console.log(add(10, 20));

// Output: 30


// =====================================================
// 9. IMPLICIT RETURN IN ARROW FUNCTIONS
//
// When an arrow function contains only one expression,
// curly braces and the return keyword can be omitted.
//
// Example:

const multiply = (num1, num2) => num1 * num2;

console.log(multiply(5, 4));

// Output: 20


// =====================================================
// 10. EXPLICIT RETURN IN ARROW FUNCTIONS
//
// When curly braces {} are used, we must explicitly
// write the return keyword if we want to return a value.
//
// Example:

const subtract = (num1, num2) => {
    return num1 - num2;
};

console.log(subtract(20, 5));

// Output: 15