//after ES6

// class User {
//     constructor(userName, email, password) {
//         this.userName = userName
//         this.email = email
//         this.password = password
//     }

//     encriptPassword() {
//         return `${this.password}abc`
//     }
// }


// const userOne = new User("vikram", "vikram@gmail.com", "password")
// console.log(userOne.encriptPassword());




// behind the scene

function User(userName, email, password) {
    this.userName = userName
    this.email = email
    this.password = password
}

User.prototype.encriptPassword = function(){
    return `${this.password}abc`
}

const userOne = new User("vikram", "vikram@gmail.com", "password")
console.log(userOne.encriptPassword());