// ============================================================
//              JAVASCRIPT EXECUTION CONTEXT
// ============================================================


// WHAT IS EXECUTION CONTEXT?
// Execution context is an environment in which JavaScript
// executes and manages code.
//
// Mainly, there are two types:
// 1. Global Execution Context (GEC)
// 2. Function Execution Context (FEC)


// ============================================================
// 1. GLOBAL EXECUTION CONTEXT (GEC)
// ============================================================

// Whenever JavaScript code starts executing, it creates a
// Global Execution Context.
//
// The Global Execution Context goes through two main phases:
//
// A. Memory Creation Phase
// B. Execution Phase


// ------------------------------------------------------------
// A. MEMORY CREATION PHASE
// ------------------------------------------------------------

// JavaScript allocates memory for variables and functions.
//
// var      -> initialized with undefined
// let/const -> registered but remain uninitialized (TDZ)
// function -> complete function definition is stored


// Example:

var name = "Vikram";

function greet() {
    console.log("Hello");
}

// During memory creation phase:
//
// name  -> undefined
// greet -> Complete function definition


// ------------------------------------------------------------
// B. EXECUTION PHASE
// ------------------------------------------------------------

// JavaScript executes the code line by line.
//
// name gets the value "Vikram".
//
// When JavaScript encounters a function call, it creates
// a new Function Execution Context.


// ============================================================
// 2. FUNCTION EXECUTION CONTEXT (FEC)
// ============================================================

// Whenever a function is called, JavaScript creates a new
// Function Execution Context.
//
// It also goes through two phases:
//
// 1. Memory Creation Phase
// 2. Execution Phase


// Example:

var userName = "Vikram";

function introduce() {

    var age = 22;

    console.log(userName);
    console.log(age);

}

introduce();

// When introduce() is called:
//
// MEMORY CREATION PHASE:
// age -> undefined
//
// EXECUTION PHASE:
// age -> 22
// console.log(userName) -> accesses the outer scope
// console.log(age)      -> prints 22
//
// After the function completes, its execution context is
// removed from the Call Stack.


// ============================================================
// 3. RETURNING A VALUE FROM A FUNCTION
// ============================================================

// When a function returns a value, that value goes back
// to the function's caller.
//
// It does not always return directly to the GEC.
// It returns to whoever called that function.

function add(a, b) {

    var result = a + b;

    return result;

}

var answer = add(10, 20);

console.log(answer);

// Execution:
//
// 1. Global Execution Context is created.
// 2. add(10, 20) is called.
// 3. A new Function Execution Context is created.
// 4. a = 10, b = 20.
// 5. result = 30.
// 6. return sends 30 back to the caller.
// 7. Function Execution Context is removed from the stack.
// 8. answer receives 30.
//
// Output: 30


// ============================================================
// 4. CALL STACK (EXECUTION STACK)
// ============================================================

// JavaScript uses a Call Stack to manage execution contexts.
//
// It follows LIFO:
//
// LIFO = Last In, First Out.
//
// This means the last function added to the stack
// is the first function to be removed.


// Example:

function first() {
    console.log("First");
}

function second() {

    first();

    console.log("Second");

}

second();

// Execution:
//
// 1. GEC enters the Call Stack.
// 2. second() is called -> pushed onto the stack.
// 3. first() is called  -> pushed onto the stack.
// 4. first() completes  -> popped from the stack.
// 5. second() continues.
// 6. second() completes -> popped from the stack.
// 7. GEC remains until the program finishes.
//
// Output:
//
// First
// Second


// ============================================================
// 5. VISUAL UNDERSTANDING OF CALL STACK
// ============================================================

// Suppose second() calls first().
//
// While first() is executing, the Call Stack looks like:
//
//       |----------------|
//       |    first()     |  <- Last In
//       |----------------|
//       |    second()    |
//       |----------------|
//       |      GEC       |  <- First In
//       |----------------|
//
// After first() completes, it is removed first.
//
// Then second() completes and is removed.
//
// GEC remains at the bottom.


// ============================================================
// IMPORTANT POINTS TO REMEMBER
// ============================================================

// 1. GEC is created when JavaScript starts executing code.
// 2. GEC has a Memory Creation Phase and Execution Phase.
// 3. Every function call creates a new FEC.
// 4. Every FEC also has its own memory and execution phases.
// 5. A function's return value goes back to its caller.
// 6. After a function completes, its execution context is
//    popped from the Call Stack.
// 7. Call Stack follows LIFO (Last In, First Out).
// 8. A function call creates a new execution context,
//    NOT a new JavaScript thread.
// 9. GEC remains at the bottom of the Call Stack while
//    function calls execute above it.