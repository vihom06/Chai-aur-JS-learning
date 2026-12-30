// falsy values
// false, 0, -0, BigInt On, "", null, undefined, NaN

//truthy values
// "O", 'false', " ", [], {}, function(){}


//how to check if the array or object is empty
// const array = []

// if(array.length === 0){
//     console.log("array is empty");
// }


// const object = {}

// if(Object.keys(object).length === 0){
//     console.log("object is empty");
// }



//Nullish Coalescing Operator(??) this is mostly for the null or undefined
//it will select other value than null or undefined
// let val;
// console.log(val = 5 ?? 10);
// console.log(val = null ?? 10);
// console.log(val = 5 ?? null);
// console.log(val = 5 ?? undefined);
// console.log(val = undefined ?? 10);
// console.log(val = null ?? 5 ?? 10);