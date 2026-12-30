// const user = {
//     userName: "vikram",
//     loginCount: 8,
//     signedIn: true,

//     getUserDetails: function(){
//         // console.log(`Username: ${this.userName}`);
//         console.log(this);
//     }
// }

// console.log(user.userName);
// // console.log(user.getUserDetails());
// user.getUserDetails() 




function user(userName, loginCount, isLoggedIn){
    this.userName = userName
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn

    // return this
}


const userOne = new user("vikram", 3, true)
const userTwo = new user("hitesh", 5, false)
const userThree = new user("ramesh", 8, true)
console.log(userOne);
console.log(userTwo);
console.log(userThree);




// as soon as we use new keyword, an empty object is created which is called instance
// constructor function is called by the new keyword
// all the arguments are passed in that instance


