// ============================================================
// JAVASCRIPT DATA TYPES
// PRIMITIVE AND NON-PRIMITIVE
// ============================================================

// JavaScript data types are broadly classified into two categories:
//
// 1. Primitive
// 2. Non-Primitive (Reference Types)
//
// The main difference is how values are copied and handled.


// ============================================================
// 1. PRIMITIVE DATA TYPES
// ============================================================

// Primitive data types:
// 1. String
// 2. Number
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol
// 7. BigInt
//
// Primitive values are copied by VALUE.
// When one variable is assigned to another, an independent
// copy of the value is created.

console.log("\n1. PRIMITIVE DATA TYPES");

let name = "Vikram";
let secondName = name;

secondName = "Omprakash";

console.table([
    { variable: "name", value: name },
    { variable: "secondName", value: secondName }
]);

// Table Note:
// 1. secondName receives a copy of name's value.
// 2. Changing secondName does not affect name.
// 3. Both variables hold independent values.


// ============================================================
// 2. NON-PRIMITIVE DATA TYPES
// ============================================================

// Non-primitive data types include:
// 1. Object
// 2. Array
// 3. Function
//
// When an object is assigned to another variable,
// its reference is copied, not a separate copy of the object.
// Both variables can refer to the same object.

console.log("\n2. NON-PRIMITIVE DATA TYPES");

let userOne = {
    email: "vikram@google.com",
    phone: 1234567890
};

let userTwo = userOne;

userTwo.email = "omprakash@google.com";

console.table([
    {
        variable: "userOne",
        email: userOne.email,
        phone: userOne.phone
    },
    {
        variable: "userTwo",
        email: userTwo.email,
        phone: userTwo.phone
    }
]);

// Table Note:
// 1. userTwo receives the reference to the same object.
// 2. Both variables refer to the same object.
// 3. Changing a property through userTwo is also visible through userOne.


// ============================================================
// 3. OBJECT REFERENCE COMPARISON
// ============================================================

// Objects are compared by reference, not by their contents.
// Even if two objects have identical properties,
// they are considered different objects.

console.log("\n3. OBJECT REFERENCE COMPARISON");

let obj1 = { name: "Vikram" };
let obj2 = { name: "Vikram" };
let obj3 = obj1;

console.table([
    { comparison: "obj1 === obj2", result: obj1 === obj2 },
    { comparison: "obj1 === obj3", result: obj1 === obj3 }
]);

// Table Note:
// 1. obj1 === obj2 returns false because they are two different objects.
// 2. obj1 === obj3 returns true because both refer to the same object.


// ============================================================
// 4. ARRAY REFERENCE BEHAVIOUR
// ============================================================

// Arrays are also reference values.
// Assigning an array to another variable copies its reference.

console.log("\n4. ARRAY REFERENCE BEHAVIOUR");

let fruitsOne = ["Apple", "Banana"];
let fruitsTwo = fruitsOne;

fruitsTwo.push("Mango");

console.table([
    { variable: "fruitsOne", value: fruitsOne.join(", ") },
    { variable: "fruitsTwo", value: fruitsTwo.join(", ") }
]);

// Table Note:
// 1. Both variables refer to the same array.
// 2. Adding Mango through fruitsTwo also changes the array
//    accessed through fruitsOne.


// ============================================================
// 5. SHALLOW COPY
// ============================================================

// A shallow copy creates a new array or object.
// The top-level structure is copied, but nested objects
// and arrays are still shared.

console.log("\n5. SHALLOW COPY - ARRAY");

let numbersOne = [10, 20, 30];
let numbersTwo = [...numbersOne];

numbersTwo.push(40);

console.table([
    { variable: "numbersOne", value: numbersOne.join(", ") },
    { variable: "numbersTwo", value: numbersTwo.join(", ") }
]);

// Table Note:
// 1. The spread operator (...) creates a new array.
// 2. Changes to the new array do not affect the original array.
// 3. Both arrays are independent at the top level.


// Shallow copy of an object

console.log("\n5. SHALLOW COPY - OBJECT");

let originalUser = {
    name: "Vikram",
    age: 22
};

let copiedUser = { ...originalUser };

copiedUser.name = "Omprakash";

console.table([
    { variable: "originalUser", name: originalUser.name, age: originalUser.age },
    { variable: "copiedUser", name: copiedUser.name, age: copiedUser.age }
]);

// Table Note:
// 1. The spread operator creates a new object.
// 2. Changing a top-level property in copiedUser
//    does not affect originalUser.


// ============================================================
// 6. SHALLOW COPY VS DEEP COPY
// ============================================================

// A shallow copy does not create independent copies of nested objects.
// A deep copy creates independent copies of nested supported data.

console.log("\n6. SHALLOW COPY VS DEEP COPY");

let original = {
    name: "Vikram",
    address: {
        city: "Mumbai"
    }
};

let shallowCopy = { ...original };

shallowCopy.name = "Omprakash";
shallowCopy.address.city = "Pune";

console.table([
    {
        variable: "original",
        name: original.name,
        city: original.address.city
    },
    {
        variable: "shallowCopy",
        name: shallowCopy.name,
        city: shallowCopy.address.city
    }
]);

// Table Note:
// 1. The top-level name property is copied independently.
// 2. The nested address object is still shared.
// 3. Changing shallowCopy.address.city also changes original.address.city.


// Deep copy using structuredClone()

console.log("\n6. DEEP COPY");

let originalData = {
    name: "Vikram",
    address: {
        city: "Mumbai"
    }
};

let deepCopy = structuredClone(originalData);

deepCopy.address.city = "Pune";

console.table([
    {
        variable: "originalData",
        name: originalData.name,
        city: originalData.address.city
    },
    {
        variable: "deepCopy",
        name: deepCopy.name,
        city: deepCopy.address.city
    }
]);

// Table Note:
// 1. structuredClone() creates a deep copy of supported data.
// 2. Nested objects are also copied independently.
// 3. Changing deepCopy does not affect originalData.


// ============================================================
// 7. TYPEOF OPERATOR
// ============================================================

// The typeof operator returns a string indicating the type
// of a value.
//
// Important:
// typeof null returns "object" because of a historical
// JavaScript behaviour.

console.log("\n7. TYPEOF OPERATOR");

console.table([
    { value: '"Vikram"', type: typeof "Vikram" },
    { value: "100", type: typeof 100 },
    { value: "true", type: typeof true },
    { value: "null", type: typeof null },
    { value: "undefined", type: typeof undefined },
    { value: "Symbol()", type: typeof Symbol() },
    { value: "100n", type: typeof 100n },
    { value: "{}", type: typeof {} },
    { value: "[]", type: typeof [] },
    { value: "function", type: typeof function () {} }
]);

// Table Note:
// 1. typeof returns "string" for strings.
// 2. typeof returns "number" for numbers.
// 3. typeof null returns "object" due to historical behaviour.
// 4. Arrays and objects both return "object".
// 5. Functions return "function".


// ============================================================
// 8. IMPORTANT POINTS TO REMEMBER
// ============================================================

// 1. Primitive values are copied by value.
//
// 2. Objects, arrays and functions are reference values.
//    Assigning them copies their reference.
//
// 3. Two variables can refer to the same object.
//
// 4. Two separate objects with identical properties
//    are not equal because their references are different.
//
// 5. Spread operator (...) creates a shallow copy.
//
// 6. structuredClone() creates a deep copy of supported data.
//
// 7. JavaScript is a pass-by-value language.
//    For objects, the copied value is a reference.
//
// 8. typeof null returns "object" due to historical behaviour.