function createUser(userName, score){
    this.userName = userName,
    this.score = score 
}

createUser.prototype.increment = function(){
    this.score++
}

createUser.prototype.printMe = function(){
    console.log(`Score is: ${score}`);
}


const userOne = new createUser("vikram", 40)
const userTwo = new createUser("hitesh", 90)

userOne.increment() 




// function createUser(userName, score){
//     this.userName = userName,
//     this.score = score,


//     this.increment = function(){
//         this.value++
//     }

//     this.printMe = function(){
//         this.value++
//     }
// }
















// function createUser(userName, score){
//     this.userName = userName,
//     this.score = score 
// }

// createUser.prototype.increment = function(){
//     this.score++
// }

// createUser.prototype.printMe = function(){
//     console.log(`Score is: ${score}`);
// }


// const userOne = new createUser("vikram", 40)
// const userTwo = new createUser("hitesh", 90)

// userOne.increment() 


// i will tell you all the steps and you tell me wheter its correct and how i have understood.
// first the function will be created called createUser and all the properties like userName and score is placed inside it. next when user type const userOne = new createUser("vikram", 40) then "new" keyword makes an empty object and assignes "this" to that empty object. later that new empty object is filled with the function called createUser and also with those two properties. and the arguments are passed in and the function is ran and the result is stored in the variable called userOne. but in this scanerio i still didnot understood that how does increment and printMe function's prototype methods are attached to that empty object or to that function

