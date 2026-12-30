// ============================================================
// JAVASCRIPT STRINGS
// ============================================================

// A string is a sequence of characters used to represent text.
//
// Strings can be created using:
// 1. Single quotes ('')
// 2. Double quotes ("")
// 3. Backticks (``)


// ============================================================
// 1. CREATING STRINGS
// ============================================================

console.log("\n1. CREATING STRINGS");

let firstName = "Vikram";
let secondName = 'Omprakash';
let fullName = `Vikram Choudhary`;

console.table([
    { variable: "firstName", value: firstName },
    { variable: "secondName", value: secondName },
    { variable: "fullName", value: fullName }
]);

// Table Note:
// 1. Strings can be created using single or double quotes.
// 2. Backticks are used to create template literals.
// 3. All three methods create primitive strings.


// ============================================================
// 2. STRING PRIMITIVE VS STRING OBJECT
// ============================================================

// A string can also be created using the String constructor.
//
// String literal creates a primitive string.
// new String() creates a String object.
//
// Prefer string literals in normal JavaScript code.

console.log("\n2. STRING PRIMITIVE VS STRING OBJECT");

let name = "Vikram";
let newName = new String("Vikram");

console.table([
    {
        variable: "name",
        value: name,
        type: typeof name
    },
    {
        variable: "newName",
        value: newName.toString(),
        type: typeof newName
    }
]);

console.table([
    { comparison: "name == newName", result: name == newName },
    { comparison: "name === newName", result: name === newName }
]);

// Table Note:
// 1. name is a primitive string.
// 2. newName is a String object.
// 3. typeof name returns "string".
// 4. typeof newName returns "object".
// 5. Loose equality compares their string values.
// 6. Strict equality returns false because their types differ.


// ============================================================
// 3. STRING LENGTH
// ============================================================

// The length property returns the number of UTF-16 code units
// in a string.
//
// Remember: length is a property, not a method.
// Therefore, do not use parentheses.

console.log("\n3. STRING LENGTH");

let language = "JavaScript";

console.table([
    { string: language, length: language.length },
    { string: "Vikram", length: "Vikram".length },
    { string: "Hello World", length: "Hello World".length }
]);

// Table Note:
// 1. length returns the number of UTF-16 code units.
// 2. Spaces are also counted.
// 3. Do not write length() because it is a property.


// ============================================================
// 4. ACCESSING STRING CHARACTERS
// ============================================================

// Characters can be accessed using:
// 1. Index notation []
// 2. charAt() method
// 3. at() method
//
// String indexing starts from 0.

console.log("\n4. ACCESSING STRING CHARACTERS");

let game = "JavaScript";

console.table([
    { method: "game[0]", result: game[0] },
    { method: "game[1]", result: game[1] },
    { method: "game.charAt(2)", result: game.charAt(2) },
    { method: "game.at(-1)", result: game.at(-1) },
    { method: "game.at(-2)", result: game.at(-2) }
]);

// Table Note:
// 1. Indexing starts from 0.
// 2. charAt() accesses a character using its index.
// 3. at() also supports negative indexes.
// 4. Negative indexes count from the end of the string.


// ============================================================
// 5. STRINGS ARE IMMUTABLE
// ============================================================

// Strings are immutable in JavaScript.
//
// This means their original characters cannot be changed
// directly after a string is created.

console.log("\n5. STRING IMMUTABILITY");

let originalName = "Vikram";

originalName[0] = "B";

console.table([
    { variable: "originalName", value: originalName }
]);

// Table Note:
// 1. Changing originalName[0] does not modify the string.
// 2. Strings are immutable.
// 3. To get a modified string, create and assign a new string.


// ============================================================
// 6. CHANGING STRING CASE
// ============================================================

// toUpperCase() converts a string into uppercase.
// toLowerCase() converts a string into lowercase.

console.log("\n6. CHANGING STRING CASE");

let message = "Hello JavaScript";

console.table([
    { method: "toUpperCase()", result: message.toUpperCase() },
    { method: "toLowerCase()", result: message.toLowerCase() }
]);

// Table Note:
// 1. toUpperCase() converts all letters to uppercase.
// 2. toLowerCase() converts all letters to lowercase.
// 3. The original string remains unchanged.


// ============================================================
// 7. TRIM METHODS
// ============================================================

// trim() removes whitespace from both ends.
// trimStart() removes whitespace from the beginning.
// trimEnd() removes whitespace from the end.

console.log("\n7. TRIM METHODS");

let userInput = "   Vikram Choudhary   ";

console.table([
    { method: "trim()", result: userInput.trim() },
    { method: "trimStart()", result: userInput.trimStart() },
    { method: "trimEnd()", result: userInput.trimEnd() }
]);

// Table Note:
// 1. trim() removes whitespace from both ends.
// 2. trimStart() removes whitespace from the beginning.
// 3. trimEnd() removes whitespace from the end.
// 4. Spaces inside the string are not removed.


// ============================================================
// 8. INCLUDES, STARTSWITH AND ENDSWITH
// ============================================================

// includes() checks whether a string contains a given value.
// startsWith() checks whether a string starts with a given value.
// endsWith() checks whether a string ends with a given value.
//
// These methods return true or false.

console.log("\n8. STRING CHECKING METHODS");

let sentence = "JavaScript is a programming language";

console.table([
    {
        method: "includes('programming')",
        result: sentence.includes("programming")
    },
    {
        method: "startsWith('JavaScript')",
        result: sentence.startsWith("JavaScript")
    },
    {
        method: "endsWith('language')",
        result: sentence.endsWith("language")
    },
    {
        method: "includes('Python')",
        result: sentence.includes("Python")
    }
]);

// Table Note:
// 1. includes() checks whether a substring exists.
// 2. startsWith() checks the beginning of a string.
// 3. endsWith() checks the ending of a string.
// 4. These methods are case-sensitive.


// ============================================================
// 9. INDEXOF AND LASTINDEXOF
// ============================================================

// indexOf() returns the first occurrence of a value.
// lastIndexOf() returns the last occurrence of a value.
//
// If the value is not found, both return -1.

console.log("\n9. INDEXOF AND LASTINDEXOF");

let text = "JavaScript is easy. JavaScript is powerful.";

console.table([
    { method: "indexOf('JavaScript')", result: text.indexOf("JavaScript") },
    { method: "lastIndexOf('JavaScript')", result: text.lastIndexOf("JavaScript") },
    { method: "indexOf('Python')", result: text.indexOf("Python") }
]);

// Table Note:
// 1. indexOf() returns the first matching index.
// 2. lastIndexOf() returns the last matching index.
// 3. Both return -1 if the value is not found.


// ============================================================
// 10. SLICE METHOD
// ============================================================

// slice(start, end) extracts a portion of a string.
//
// start: Starting index (included).
// end: Ending index (excluded).
//
// slice() does not modify the original string.

console.log("\n10. SLICE METHOD");

let programming = "JavaScript";

console.table([
    { method: "slice(0, 4)", result: programming.slice(0, 4) },
    { method: "slice(4, 10)", result: programming.slice(4, 10) },
    { method: "slice(0, -1)", result: programming.slice(0, -1) },
    { method: "slice(-6)", result: programming.slice(-6) }
]);

// Table Note:
// 1. The starting index is included.
// 2. The ending index is excluded.
// 3. Negative indexes count from the end.
// 4. The original string remains unchanged.


// ============================================================
// 11. SUBSTRING METHOD
// ============================================================

// substring(start, end) extracts characters between two indexes.
//
// The ending index is excluded.
// Negative values are treated as 0.

console.log("\n11. SUBSTRING METHOD");

let course = "JavaScript";

console.table([
    { method: "substring(0, 4)", result: course.substring(0, 4) },
    { method: "substring(4, 10)", result: course.substring(4, 10) },
    { method: "substring(4, 0)", result: course.substring(4, 0) },
    { method: "substring(-3, 4)", result: course.substring(-3, 4) }
]);

// Table Note:
// 1. The ending index is excluded.
// 2. If start is greater than end, substring() swaps them.
// 3. Negative values are treated as 0.
// 4. slice() and substring() handle negative indexes differently.


// ============================================================
// 12. REPLACE AND REPLACEALL
// ============================================================

// replace() replaces the first matching occurrence.
// replaceAll() replaces all matching occurrences.

console.log("\n12. REPLACE AND REPLACEALL");

let announcement = "JavaScript is easy. JavaScript is powerful.";

console.table([
    {
        method: "replace('JavaScript', 'JS')",
        result: announcement.replace("JavaScript", "JS")
    },
    {
        method: "replaceAll('JavaScript', 'JS')",
        result: announcement.replaceAll("JavaScript", "JS")
    }
]);

// Table Note:
// 1. replace() replaces only the first matching occurrence
//    when using a string search value.
// 2. replaceAll() replaces all matching occurrences.
// 3. Both methods return a new string.


// ============================================================
// 13. CONCAT METHOD
// ============================================================

// concat() joins two or more strings.

console.log("\n13. CONCAT METHOD");

let first = "Hello";
let second = "World";

let combined = first.concat(" ", second);

console.table([
    { variable: "first", value: first },
    { variable: "second", value: second },
    { variable: "combined", value: combined }
]);

// Table Note:
// 1. concat() joins multiple strings.
// 2. It returns a new string.
// 3. The original strings remain unchanged.
// 4. The + operator and template literals can also join strings.


// ============================================================
// 14. SPLIT METHOD
// ============================================================

// split() converts a string into an array.
//
// It separates the string based on the given separator.

console.log("\n14. SPLIT METHOD");

let hobbies = "Coding,Reading,Gaming";

console.table([
    { method: "split(',')", result: hobbies.split(",").join(" | ") },
    { method: "split('')", result: hobbies.split("").join(" | ") }
]);

// Table Note:
// 1. split(',') separates the string wherever a comma occurs.
// 2. split('') separates the string into UTF-16 code units.
// 3. split() returns an array, not a string.


// ============================================================
// 15. REPEAT METHOD
// ============================================================

// repeat() returns a new string repeated a specified number of times.

console.log("\n15. REPEAT METHOD");

let star = "*";

console.table([
    { method: "repeat(3)", result: star.repeat(3) },
    { method: "repeat(5)", result: star.repeat(5) }
]);

// Table Note:
// 1. repeat() repeats a string the specified number of times.
// 2. The original string remains unchanged.


// ============================================================
// 16. PADSTART AND PADEND
// ============================================================

// padStart() adds characters at the beginning.
// padEnd() adds characters at the end.
//
// Both methods pad the string until it reaches the target length.

console.log("\n16. PADSTART AND PADEND");

let number = "5";

console.table([
    { method: "padStart(3, '0')", result: number.padStart(3, "0") },
    { method: "padEnd(3, '0')", result: number.padEnd(3, "0") }
]);

// Table Note:
// 1. padStart() adds padding at the beginning.
// 2. padEnd() adds padding at the end.
// 3. The target length includes the original string length.


// ============================================================
// 17. STRING CONVERSION
// ============================================================

// String() converts a value into a primitive string.

console.log("\n17. STRING CONVERSION");

let score = 100;
let isLoggedIn = true;

console.table([
    { original: score, converted: String(score), type: typeof String(score) },
    { original: isLoggedIn, converted: String(isLoggedIn), type: typeof String(isLoggedIn) }
]);

// Table Note:
// 1. String() converts values into strings.
// 2. The converted value is a primitive string.


// ============================================================
// 18. TEMPLATE LITERALS
// ============================================================

// Template literals use backticks (`).
//
// They allow variables and expressions to be embedded
// directly inside a string using ${}.

console.log("\n18. TEMPLATE LITERALS");

let student = "Vikram";
let age = 22;

let details = `My name is ${student} and I am ${age} years old.`;

console.table([
    { variable: "student", value: student },
    { variable: "age", value: age },
    { variable: "details", value: details }
]);

// Table Note:
// 1. Template literals use backticks.
// 2. ${} is used to embed variables and expressions.
// 3. They support multi-line strings.


// ============================================================
// 19. IMPORTANT STRING POINTS
// ============================================================

// 1. Strings are primitive data types.
//
// 2. Strings are immutable.
//
// 3. String indexing starts from 0.
//
// 4. length is a property, not a method.
//
// 5. String methods generally return new values
//    without modifying the original string.
//
// 6. String comparison is case-sensitive.
//
// 7. new String() creates a String object.
//    Prefer primitive strings in normal code.
//
// 8. slice() supports negative indexes.
//
// 9. split() converts a string into an array.
//
// 10. JavaScript strings use UTF-16 encoding.
//     Therefore, length does not always equal the number
//     of user-perceived characters.