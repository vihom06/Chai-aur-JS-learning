
// =====================================================
// 1. "this" refers to a value determined by the current
//    execution context.
//
// Explanation:
//    Think of "this" as a way to identify whose properties
//    we want to access. Its value depends on how a function
//    is called or the environment in which it is used.


// =====================================================
// 2. We use "this.propertyName" to access properties
//    through this.
//
// Explanation:
//    "this" is followed by a dot and the property name.
//    It allows us to access a particular property.
//
// Example:

const student = {
    name: "Vikram",
    age: 22
};

console.log(student.name); // Vikram
console.log(student.age);  // 22


// =====================================================
// 3. "this" does not automatically refer to an object
//    when used directly inside an object literal.
//
// Explanation:
//    When an object is being created, "this" does not
//    automatically point to that object.
//    It refers to the surrounding context.
//
// Example:

const course = {
    courseName: "JavaScript",
    coursePrice: 999,

    subject: this.courseName
};

console.log(course.subject); // undefined (in a normal browser script)


// =====================================================
// 4. "this" inside a standalone block does not refer
//    to variables declared inside that block.
//
// Explanation:
//    A block can have its own variables, but those
//    variables are not automatically properties of "this".
//    Access block variables directly.
//
// Example:

{
    let number1 = 10;
    let number2 = 20;

    console.log(number1);      // 10
    console.log(number2);      // 20

    console.log(this.number1); // undefined
    console.log(this.number2); // undefined
}


// =====================================================
// 5. Inside a regular object method, "this" refers to
//    the object that calls the method.
//
// Explanation:
//    When an object calls its method, "this" refers to
//    that object. We can access its properties using this.
//
// Example:

const user = {
    username: "Vikram",
    age: 22,

    welcomeMessage: function() {
        console.log(`Welcome ${this.username}`);
        console.log(`Your age is ${this.age}`);
    }
};

user.welcomeMessage();

// Output:
// Welcome Vikram
// Your age is 22


// =====================================================
// 6. In a normal browser script:
//    Top-level "this" -> window
//
// Explanation:
//    The browser provides a global object called "window".
//    At the top level of a normal browser script,
//    "this" refers to that window object.
//
// Example (Browser only):

console.log(this); // Window


// =====================================================
// 7. In Node.js CommonJS:
//    Top-level "this" -> {}
//
// Explanation:
//    Node.js wraps CommonJS files inside a function.
//    Therefore, top-level "this" refers to the exports
//    object, which is initially an empty object.
//
// Example (Node.js CommonJS only):

console.log(this); // {}


// =====================================================
// 8. In JavaScript ES modules:
//    Top-level "this" -> undefined
//
// Explanation:
//    ES modules have their own module-level scope.
//    At the top level of an ES module, "this" is undefined.
//
// Example (ES module):

console.log(this); // undefined
