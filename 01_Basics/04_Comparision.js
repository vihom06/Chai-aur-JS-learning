"use strict";

// ==========================================
// 1. NULL COMPARISONS
// ==========================================

console.log("\n1. NULL COMPARISONS")

console.table([
    { comparison: "null > 0", result: null > 0 },
    { comparison: "null < 0", result: null < 0 },
    { comparison: "null >= 0", result: null >= 0 },
    { comparison: "null <= 0", result: null <= 0 },
    { comparison: "null == 0", result: null == 0 },
    { comparison: "null === 0", result: null === 0 }
])


// ==========================================
// 2. UNDEFINED COMPARISONS
// ==========================================

console.log("\n2. UNDEFINED COMPARISONS")

console.table([
    { comparison: "undefined > 0", result: undefined > 0 },
    { comparison: "undefined < 0", result: undefined < 0 },
    { comparison: "undefined >= 0", result: undefined >= 0 },
    { comparison: "undefined <= 0", result: undefined <= 0 },
    { comparison: "undefined == null", result: undefined == null },
    { comparison: "undefined === null", result: undefined === null },
    { comparison: "undefined == 0", result: undefined == 0 }
])


// ==========================================
// 3. STRING VS NUMBER COMPARISONS
// ==========================================

console.log("\n3. STRING VS NUMBER COMPARISONS")

console.table([
    { comparison: '"5" > 3', result: "5" > 3 },
    { comparison: '"5" < 10', result: "5" < 10 },
    { comparison: '"5" == 5', result: "5" == 5 },
    { comparison: '"5" === 5', result: "5" === 5 },
    { comparison: '"05" == 5', result: "05" == 5 },
    { comparison: '"05" === 5', result: "05" === 5 },
    { comparison: '"5" > "10"', result: "5" > "10" }
])


// ==========================================
// 4. BOOLEAN COMPARISONS
// ==========================================

console.log("\n4. BOOLEAN COMPARISONS")

console.table([
    { comparison: "true == 1", result: true == 1 },
    { comparison: "true === 1", result: true === 1 },
    { comparison: "false == 0", result: false == 0 },
    { comparison: "false === 0", result: false === 0 },
    { comparison: "true > false", result: true > false },
    { comparison: 'true == "1"', result: true == "1" },
    { comparison: 'false == ""', result: false == "" }
])


// ==========================================
// 5. EMPTY STRING AND ZERO COMPARISONS
// ==========================================

console.log("\n5. EMPTY STRING AND ZERO COMPARISONS")

console.table([
    { comparison: '"" == 0', result: "" == 0 },
    { comparison: '"" === 0', result: "" === 0 },
    { comparison: '"" == false', result: "" == false },
    { comparison: '" " == 0', result: " " == 0 },
    { comparison: '"0" == 0', result: "0" == 0 },
    { comparison: '"0" === 0', result: "0" === 0 },
    { comparison: 'Boolean("")', result: Boolean("") },
    { comparison: 'Boolean("0")', result: Boolean("0") }
])


// ==========================================
// 6. NAN COMPARISONS
// ==========================================

console.log("\n6. NAN COMPARISONS")

let value = Number("Vikram")

console.table([
    { comparison: "NaN == NaN", result: NaN == NaN },
    { comparison: "NaN === NaN", result: NaN === NaN },
    { comparison: "NaN > 0", result: NaN > 0 },
    { comparison: "NaN < 0", result: NaN < 0 },
    { comparison: "NaN >= 0", result: NaN >= 0 },
    { comparison: "NaN <= 0", result: NaN <= 0 },
    { comparison: "isNaN(value)", result: isNaN(value) },
    { comparison: "Number.isNaN(value)", result: Number.isNaN(value) }
])


// ==========================================
// 7. ARRAY COMPARISONS
// ==========================================

console.log("\n7. ARRAY COMPARISONS")

console.table([
    { comparison: "[] == 0", result: [] == 0 },
    { comparison: "[] == false", result: [] == false },
    //{ comparison: "[] === []", result: [] === [] },
    { comparison: "[1] == 1", result: [1] == 1 },
    { comparison: "[1,2] == '1,2'", result: [1, 2] == "1,2" },
    //{ comparison: "[1] === [1]", result: [1] === [1] }
])


// ==========================================
// 8. OBJECT COMPARISONS
// ==========================================

console.log("\n8. OBJECT COMPARISONS")

let obj1 = { name: "Vikram" }
let obj2 = { name: "Vikram" }
let obj3 = obj1

console.table([
    { comparison: "obj1 == obj2", result: obj1 == obj2 },
    { comparison: "obj1 === obj2", result: obj1 === obj2 },
    { comparison: "obj1 == obj3", result: obj1 == obj3 },
    { comparison: "obj1 === obj3", result: obj1 === obj3 }
])


// ==========================================
// END
// ==========================================

console.log("\nAll comparison examples executed successfully.")
