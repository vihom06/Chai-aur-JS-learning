// // const student = {
// //     name: "Vikram",

// //     introduce: function() {
// //         console.log(this.name);
// //     }
// // };

// // // console.log(student);
// // // console.log("1 " + student);    |____using these both will concatinate the string 1 with the object student and converts object to string which is ([object object]) and add it to the string 1 
// // // console.log(`1 ${student}`);    |
// // // console.log("1" , student);     --> to display the object with the string, use the comma , which displays multiple object without concatinating or converting datatypes
// // // console.log("2 " +student.name);
// // // console.log("3 " +student.introduce);
// // // console.log("4 " +student.introduce());
// // student
// // // student()    -> TypeError
// // student.name
// // // student.name()    -> TypeError
// // student.introduce
// // student.introduce()


// const array = [1, 2, 3, 4, 5];
// const object = { name: "vikram", place: "mumbai", animal: "elephant", thing: "bike", age: 21 };
// const string = "vikram";





// // 1. CLASSIC FOR
// console.log("--- classic for: array ---");
// for (let i = 0; i < array.length; i++) {
//     console.log(array[i]);
// }

// console.log("--- classic for: object ---");
// const keys = Object.keys(object); // objects have no length or index
// for (let i = 0; i < keys.length; i++) {
//     console.log(keys[i], object[keys[i]]);
// }

// console.log("--- classic for: string ---");
// for (let i = 0; i < string.length; i++) {
//     console.log(string[i]);
// }





// // 2. FOR...OF (values)
// console.log("--- for of: array ---");
// for (const value of array) {
//     console.log(value);
// }

// console.log("--- for of: object ---");
// for (const [key, value] of Object.entries(object)) {
//     console.log(key, value);
// }

// console.log("--- for of: string ---");
// for (const char of string) {
//     console.log(char);
// }





// // 3. FOR...IN (keys)
// console.log("--- for in: array ---");
// for (const index in array) {
//     console.log(index, array[index]);
// }

// console.log("--- for in: object ---");
// for (const key in object) {
//     console.log(key, object[key]);
// }

// console.log("--- for in: string ---");
// for (const index in string) {
//     console.log(index, string[index]);
// }





// // 4. FOREACH (array method)
// console.log("--- forEach: array ---");
// array.forEach((value) => {
//     console.log(value);
// });

// console.log("--- forEach: object ---");
// Object.entries(object).forEach(([key, value]) => {
//     console.log(key, value);
// });

// console.log("--- forEach: string ---");
// [...string].forEach((char) => { // strings have no forEach
//     console.log(char);
// });





// // 5. FOR AWAIT...OF (needs an async function)
// async function runAsync() {
//     console.log("--- for await: array ---");
//     for await (const value of array) {
//         console.log(value);
//     }

//     console.log("--- for await: object ---");
//     for await (const [key, value] of Object.entries(object)) {
//         console.log(key, value);
//     }

//     console.log("--- for await: string ---");
//     for await (const char of string) {
//         console.log(char);
//     }
// }

// runAsync();




// 'use strict'

// class person{
//     constructor(name, age){
//         name = this.name;
//         age = this.age;
//     }
// }


// const p1 = new person("vikram", 23)
// console.log(p1);

// const p2 = new person()
// p2.name = "Rohan"
// p2.age = 43
// console.log(p2);



/*

    this -> {name, age}

*/





// function stopWatch(){
//     start = 0;
//     setInterval(() => {
//         console.log(this.start++);
//         const anotherOne = () => {
//             console.log(start);
//         }
//         anotherOne()
//     }, 1000);
// }


// function stopWatch(){
//     start = 0;
//     setInterval(() => {
//         console.log(start++);
//     }, 1000);
// }


// function stopWatch(){
//     start = 0;
//     setInterval(function going() {
//         console.log(start++);
//         {
//             startValue = this.start
//             console.log(startValue);
//         }
//     }, 1000);
// }


// function stopWatch(){
//     start = 0;
//     setInterval(function going() {
//         console.log(this.start++);
//     }, 1000);
// }

// stopWatch()



// let object = {
//     name: "vikram",
//     city: "mumbai",
//     getInfo: function(){
//         console.log(`${name} from ${city}`);
//     }
// }

// console.log(object.name);
// console.log(object.city); 
// object.getInfo()
// 'use strict'



const user = {
    name: "vikram",
    greet: () => {
        console.log(this);
    }
}