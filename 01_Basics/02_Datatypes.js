// Official JavaScript Specification:
// https://tc39.es/ecma262/

// MDN JavaScript Documentation:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript


// 1. Strict Mode
"use strict";

// Strict mode enables stricter rules for JavaScript.
// It helps identify common coding mistakes.

// Example:
// x = 10;  // ReferenceError: x is not defined
// Because the variable was not declared using let, const or var.


// 2. Alert
// alert(3 + 3);

// alert() works in browsers because it is provided by the browser's Window API.
// It does not work directly in Node.js because Node.js does not provide alert().


// 3. Data Types

console.log(typeof "Vikram");      // string
console.log(typeof 33);            // number
console.log(typeof true);          // boolean
console.log(typeof undefined);     // undefined
console.log(typeof null);          // object (historical JavaScript behaviour)


// 4. Important: typeof null

console.log(typeof null); // object

// This is a known historical bug in JavaScript.
// null represents an intentional absence of a value.
// However, typeof null returns "object" for backward compatibility.


// 5. Difference between null and undefined

let value1 = null;
let value2;

console.log(value1); // null
console.log(value2); // undefined

console.log(typeof value1); // object
console.log(typeof value2); // undefined

/*
null:
- Intentional absence of a value.
- Assigned explicitly by the developer.

undefined:
- A variable that has been declared but not assigned a value.
- JavaScript also uses it when a value is missing.
*/
