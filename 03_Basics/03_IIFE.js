// ============================================================
//       IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)
// ============================================================


// WHAT IS IIFE?
// IIFE stands for Immediately Invoked Function Expression.
// It is a function that executes immediately after it is defined.
// We do not need to call it separately.


// BASIC SYNTAX:

(function () {
    console.log("Hello Vikram");
})();

// Output: Hello Vikram


// UNDERSTANDING THE SYNTAX:
// (function() { ... }) -> Groups the function as an expression.
// ()                  -> Immediately invokes (executes) it.
// ;                   -> Terminates the statement.


// ============================================================
// WHY DO WE USE IIFE?
// ============================================================


// 1. IMMEDIATE EXECUTION
// To execute a function immediately without making a separate
// function call.

// Normal function:

function greet() {
    console.log("Hello from normal function");
}

greet(); // Separate function call required.


// Using IIFE:

(function () {
    console.log("Hello from IIFE");
})();

// The function executes immediately after its definition.


// ------------------------------------------------------------


// 2. TO AVOID GLOBAL SCOPE POLLUTION
// Global scope pollution means creating unnecessary variables
// and functions in the global scope, which can cause naming
// conflicts with other parts of the program.


// Without IIFE:

var userName = "Vikram";

function welcome() {
    console.log("Welcome");
}

// In a browser's classic script, these declarations can create
// global names and potentially conflict with other scripts.


// Using IIFE:

(function () {

    var name = "Vikram";

    function greetUser() {
        console.log("Hello " + name);
    }

    console.log(name);
    greetUser();

})();

// name and greetUser are local to the IIFE.
// They cannot be accessed directly from outside it.
// This helps prevent global scope pollution.


// ============================================================
// PASSING ARGUMENTS TO AN IIFE
// ============================================================

// We can pass arguments to an IIFE just like a normal function.

(function (name) {
    console.log("Hello " + name);
})("Vikram");

// name    -> Parameter
// "Vikram" -> Argument

// Output: Hello Vikram


// ============================================================
// TYPES OF IIFE
// ============================================================


// 1. NAMED IIFE
// An IIFE that has a function name.

(function greet() {
    console.log("Named IIFE");
})();

// Output: Named IIFE


// 2. ANONYMOUS IIFE
// An IIFE without a function name.

(function () {
    console.log("Anonymous IIFE");
})();

// Output: Anonymous IIFE


// 3. ARROW FUNCTION IIFE
// We can also use arrow function syntax to create an IIFE.

(() => {
    console.log("Arrow Function IIFE");
})();

// Output: Arrow Function IIFE


// ============================================================
// WRITING MULTIPLE IIFEs
// ============================================================

// We can write multiple IIFEs in the same file.
// Use semicolons to separate them.
// A comma is NOT required between separate IIFEs.

(function () {
    console.log("First IIFE");
})();

(function () {
    console.log("Second IIFE");
})();

// Output:
// First IIFE
// Second IIFE


// ============================================================
// IMPORTANT POINTS TO REMEMBER
// ============================================================

// 1. IIFE = Immediately Invoked Function Expression.
// 2. It executes immediately after being defined.
// 3. First parentheses group the function expression.
// 4. Second parentheses invoke the function.
// 5. It creates its own function scope.
// 6. Variables and functions declared inside it remain local.
// 7. It helps avoid unnecessary global variables and naming
//    conflicts.
// 8. We can pass arguments to an IIFE.
// 9. We can use regular functions or arrow functions.
// 10. Use semicolons to separate multiple IIFEs.
// 11. IIFE executes the function, not every variable or object
//     independently.