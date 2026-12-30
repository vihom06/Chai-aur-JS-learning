//              A promise is an Object.
// initialize promise using new keyword.
// pass function inside it -> pass resolve and rejected in the function
// connect resolve() in function
// use .then which is related to resolve 

//***********   if i uncomment all the code and run, the first output will be promiseSixAsync and then promiseSix and then all the code will run.   ***************
//***********even   if these two functions are written in the last, it will be executed first.  ***************
//***********   this is because the fetch uses the priority queue and all other uses less priority.  queue***************





// const promiseOne = new Promise(function (resolve, rejected) {
//     setTimeout(function () {
//         resolve()
//         console.log("after 1 second");
//     }, 1000)
// })

// promiseOne.then(function () {
//     console.log("resolved successfully");
// })





// new Promise(function (resolve, rejected) {
//     setTimeout(function () {
//         console.log("after 1 second");
//         resolve()
//     }, 1000)
// }).then(function () {
//     console.log("resolved successfully");
// })





// const promiseThree = new Promise(function (resolve, rejected) {
//     setTimeout(function () {
//         console.log("after 1 second");
//         resolve("vikram")
//     }, 1000)
// })
// promiseThree.then(function (name) {
//     console.log(`resolved successfully ${name}`);
// })





// const promiseFour = new Promise(function (resolve, rejected) {
//     setTimeout(() => {
//         let error = true
//         if (!error) console.log("successful");
//         else rejected("choudhary")
//         resolve({ name: "vikram", age: 21 })
//         console.log("after 1 second");
//     }, 1000);
// })

// promiseFour.then(function (userObject) {
//     console.log(userObject);
//     return userObject
// }).then(function (userObject) {
//     console.log(userObject.name);
//     return userObject
// }).then(function (userObject) {
//     console.log(userObject.age);
// }).catch(function (error) {
//     console.log(error);
// })





// const promiseFourConfusion = new Promise(function (resolve, rejected) {
//     setTimeout(() => {
//         let error = true
//         if (!error) console.log("successful");
//         else resolve({ name: "vikram", age: 21 })
//         resolve({ name: "vikram", age: 21 })
//         rejected("choudhary")
//         console.log("after 1 second");
//     }, 1000);
// })

// promiseFourConfusion.then(function (userObject) {
//     console.log(userObject);
//     return userObject
// }).then(function (userObject) {
//     console.log(userObject.name);
//     return userObject
// }).then(function (userObject) {
//     console.log(userObject.age);
// }).catch(function (error) {
//     console.log(error);
// })





// const promiseFive = new Promise(function (resolve, rejected) {
//     setTimeout(() => {
//         let error = true
//         if (!error) console.log("successful");
//         else rejected("sirvi")
//         console.log("after 1 second");
//         resolve({ name: "omprakask", age: 21 })
//     }, 1000);
// })

// async function handlePromiseAsync() {
//     try {
//         const response = await promiseFive
//         console.log(response);
//     } catch (error) {
//         console.log(error);
//     }
// }

// handlePromiseAsync()




// async function promiseSixAsync() {
//     try {
//         const response = await fetch("https://api.github.com/users/hiteshchoudhary")
//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.error(error);
//     }
// }

// promiseSixAsync()







// const promiseSix = fetch("https://api.github.com/users/hiteshchoudhary")
//     .then(function (promiseSix) {
//         if (!promiseSix.ok) {
//             throw new Error("Unsuccessful")
//         }
//         else {
//             return promiseSix.json()
//         }
//     })
//     .then(function (data) {
//         console.log(data);
//     })
//     .catch(function (error) {
//         console.log(error)
//     })



// const asdf = new Promise(function name(resolve, rejected) {
//     setTimeout(function name() {
//         console.log("Success");
//     }, 1000)
//     resolve()
//     rejected(function name() {
//         console.log("Unsuccessful");
//     })
// })


// asdf.then(function name(){
//     console.log("Success in then");
// }).catch(function name(){
//     console.log("Catched");
// })



