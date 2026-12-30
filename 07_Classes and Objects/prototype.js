// we can use the prototype to make our own properties and methods in any object.
/*
    
    if we define any methods in the object using Object.prototype.methodName = function(){}

    similarly, if we want to add methods in the prototype of array, string, function then we can simply add by changing first word of command to the desired. like Array.prototype.methodName = function(){}


    function -------\
                     \
    array ------------>> Object ----->> NULL
                     /
    string ---------/


*/


/*

    if we have multiple objects and we want to share some properties or methods to other then we can use: 
    insideReferredObject __proto__: referringObjectName 
    
    example: 
const user = {
    userName: "vikram",
    age: 22,
    gender: "male"
}

const teacher = {
    teacherId: 333333333,
    __proto__: user
}

console.log(teacher);
console.log(teacher.userName);
console.log(teacher.age);
console.log(teacher.gender);



    more modern way of setting the prototypes of one object to other or giving permisions of one object's methods and properties to other:
    Object.setPrototypeOf(kis object ke andar, kis object se)

    example: 
const user = {
    userName: "vikram",
    age: 22,
    gender: "male"
}

const teacher = {
    teacherId: 333333333,
    // __proto__: user
}

Object.setPrototypeOf(teacher, user)

console.log(teacher);
console.log(teacher.userName);
console.log(teacher.age);
console.log(teacher.gender);

*/



