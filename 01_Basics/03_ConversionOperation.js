// Original values
let value1 = "33"
let value2 = "33abc"
let value3 = "Vikram"
let value4 = null
let value5 = undefined
let value6 = true
let value7 = false
let value8 = 0
let value9 = 1
let value10 = ""


// 1. Number Conversion
console.log("NUMBER CONVERSION")

console.table([
    { original: value1, converted: Number(value1), type: typeof Number(value1) },
    { original: value2, converted: Number(value2), type: typeof Number(value2) },
    { original: value3, converted: Number(value3), type: typeof Number(value3) },
    { original: value4, converted: Number(value4), type: typeof Number(value4) },
    { original: value5, converted: Number(value5), type: typeof Number(value5) },
    { original: value6, converted: Number(value6), type: typeof Number(value6) },
    { original: value7, converted: Number(value7), type: typeof Number(value7) },
    { original: value8, converted: Number(value8), type: typeof Number(value8) },
    { original: value9, converted: Number(value9), type: typeof Number(value9) },
    { original: value10, converted: Number(value10), type: typeof Number(value10) }
])


// 2. String Conversion
console.log("STRING CONVERSION")

console.table([
    { original: value1, converted: String(value1), type: typeof String(value1) },
    { original: value4, converted: String(value4), type: typeof String(value4) },
    { original: value5, converted: String(value5), type: typeof String(value5) },
    { original: value6, converted: String(value6), type: typeof String(value6) },
    { original: value7, converted: String(value7), type: typeof String(value7) },
    { original: value8, converted: String(value8), type: typeof String(value8) }
])


// 3. Boolean Conversion
console.log("BOOLEAN CONVERSION")

console.table([
    { original: value1, converted: Boolean(value1), type: typeof Boolean(value1) },
    { original: value3, converted: Boolean(value3), type: typeof Boolean(value3) },
    { original: value4, converted: Boolean(value4), type: typeof Boolean(value4) },
    { original: value5, converted: Boolean(value5), type: typeof Boolean(value5) },
    { original: value6, converted: Boolean(value6), type: typeof Boolean(value6) },
    { original: value7, converted: Boolean(value7), type: typeof Boolean(value7) },
    { original: value8, converted: Boolean(value8), type: typeof Boolean(value8) },
    { original: value9, converted: Boolean(value9), type: typeof Boolean(value9) },
    { original: value10, converted: Boolean(value10), type: typeof Boolean(value10) }
])


// 4. parseInt() Conversion
console.log("PARSE INT")

console.table([
    { original: "33", converted: parseInt("33") },
    { original: "33abc", converted: parseInt("33abc") },
    { original: "33.99", converted: parseInt("33.99") },
    { original: "abc33", converted: parseInt("abc33") }
])


// 5. parseFloat() Conversion
console.log("PARSE FLOAT")

console.table([
    { original: "33.99", converted: parseFloat("33.99") },
    { original: "33.99abc", converted: parseFloat("33.99abc") },
    { original: "33", converted: parseFloat("33") },
    { original: "abc33.99", converted: parseFloat("abc33.99") }
])