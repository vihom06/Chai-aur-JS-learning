// extends, super

class User {
    constructor(userName){
        this.userName = userName
    }

    logMe(){
        console.log(`user name is: ${this.userName}`);
    }
}


class Teacher extends User{
    constructor(userName, email, password){
        super(userName)
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`new course was added by ${this.userName}`);
    }
}


const teacherOne = new Teacher("vikram", "vikram@gmail.com", "234234234")
teacherOne.addCourse()
teacherOne.logMe()

const teacherTwo = new User("omprakash")
teacherTwo.logMe()