const myArray = [0, 1, 2, 3, 4, 5];

console.log(`original array: ${myArray}`);   // 0,1,2,3,4,5
console.log(myArray.slice(1, 3));
console.log(`after slice: ${myArray}`);      // 0,1,2,3,4,5

console.log(myArray.splice(1, 3));
console.log(`after splice: ${myArray}`);     // 0,4,5


//interesting topics
//spread operator ...
Array.isArray()
Array.from()
Array.of()