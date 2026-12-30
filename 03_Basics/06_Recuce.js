// there are many for loops which are: 
//  classic for loop
//  for in loop -> indexes -> objects
//  for of loop -> values -> arrays and strings
//  for await loop -> none of my businesssssssss


// for iterating in an array, special method is developed which is: 
//  .forEach()   -> this does not return anything 
//  .filter()    |__ these by default returns value
//  .map()       |




// const array = [1, 2, 3, 4, 5];
// const object = { name: "vikram", place: "mumbai", animal: "elephant", thing: "bike", age: 21 };
// const string = "vikram";




// for (const key in array) {
//     console.log(array[key]);
// }

// for (const key in object) {
//     console.log(object[key]);
// }

// for (const key in string) {
//     console.log(string[key]);
// }




// for (const key of array) {
//     console.log(key);
// }

// for (const [key, value] of Object.entries(object)) {
//     console.log(key, value);
// }

// for (const key of string) {
//     console.log(key);
// }




// array.forEach( function (value) {
//     console.log(value);
// } )

//  for each is only for the array and if we want to use for each for object or string then we have to convert those object or string into the array and then use for each method/function
// object.forEach( function (value) {
//     console.log(value);
// } )

// string.forEach( function (value) {
//     console.log(value);
// } )

















//reduce

//  there is one important method which is .reduce()
//  this is only for the arrays
//  it takes a call back function 
//  and it takes two values: accumulator and currentValue


// const array = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// // const total = array.reduce( function( acc, currVal) {
// //     console.log(currVal)
// //     console.log(acc)
// //     return currVal + acc
// // }, 0 )

// const total = array.reduce( (acc, currVal) => acc+currVal, 0 )

// console.log(total);