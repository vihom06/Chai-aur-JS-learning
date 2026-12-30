class User {
    constructor(userName) {
        this.userName = userName;
    }

    setEmail(email) {
        this.email = email;
    }

    sayHi(){
        console.log(`hello ${this.userName}`);
    }

    static setPass(pass) {
        this.pass = pass;
    }
}

class Teacher extends User {
    constructor(userName, email, pass) {
        super(userName);
        this.setEmail(email);

        Teacher.setPass(pass);
    }
}

const teacher = new Teacher("vikram", "vikram@gmail.com", "2343223");

console.log(teacher);
console.log(Teacher.pass);
console.log(teacher.sayHi());