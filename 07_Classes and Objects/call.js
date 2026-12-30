// by using return, we can set the userName value then what is the need of .call
// function setUserName(userName){
//     //complex DB calculations
//     return this.userName = userName
// }


// function createUser(userName, email, password){
//     this.userName = setUserName(userName)
//     this.email = email
//     this.password = password
// }

// const userOne = new createUser("vikram", "vikram@gmail.com", "23423423")
// console.log(userOne);




// why is userName not defined and also why to set "this" in the argument
// function setUserName(userName){
//     //complex DB calculations
//     this.userName = userName
// }


// function createUser(userName, email, password){
//     this.userName = setUserName.call(this, userName)
//     this.email = email
//     this.password = password
// }

// const userOne = new createUser("vikram", "vikram@gmail.com", "23423423")
// console.log(userOne);






// correct code 
// function setUserName(userName){
//     //complex DB calculations
//     this.userName = userName
// }


// function createUser(userName, email, password){
//     setUserName.call(this, userName)
//     this.email = email
//     this.password = password
// }

// const userOne = new createUser("vikram", "vikram@gmail.com", "23423423")
// console.log(userOne);

