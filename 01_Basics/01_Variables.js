// 1. const - Cannot be reassigned
const name = "Vikram"

// 2. let - Can be reassigned
let place = "Mumbai"

// 3. var - Can be reassigned (older way of declaring variables)
var animal = "Elephant"

// 4. Avoid declaring variables without let, const or var
// thing = "Bike"  // Bad practice (creates a global variable in non-strict mode)

// Reassigning variables
// name = "Manish"  // Error: Assignment to constant variable

place = "Vasai"
animal = "Lion"

// Display variables in table format
console.table([
    { variable: "name", value: name, keyword: "const" },
    { variable: "place", value: place, keyword: "let" },
    { variable: "animal", value: animal, keyword: "var" }
])

/*
IMPORTANT CONCEPTS:

1. const:
   - Cannot be reassigned.
   - Must be initialized when declared.

2. let:
   - Can be reassigned.
   - Has block scope.

3. var:
   - Can be reassigned.
   - Has function scope, not block scope.
   - Can be redeclared in the same scope.

4. Undeclared variables:
   - Assigning a value without let, const or var
     creates a global variable in non-strict mode.
   - Throws an error in strict mode.

BEST PRACTICE:
- Use const by default.
- Use let when reassignment is required.
- Avoid var in modern JavaScript.
*/