//  outside everything
/*
    //  strict mode
        {}


    //  non-strict mode
        {}


*/











//  inside function
/*
    //  strict mode
        undefined


    //  non-strict mode
        global


*/













//  inside object
/*
    //  strict mode
        {}


    //  non-strict mode
        {}


*/










//  inside method
/*
    
    //  function with name (classic function)

    //  arrow function


*/





















// const object = {
    
//     greet() {
//         console.log(this);
//     },

    
//     x: function() {
//         console.log(this);
//     },

    
//     y: () => {
//         console.log(this);
//     },

    
//     z: function() {
//         console.log(this);
//     },


//     a: function sayHello() {
//         console.log(this);
//     }
// };

// // object.greet()
// // object.x()
// // object.y()
// // object.z()
// // object.a()


// // Calling without an object
// object.greet.call();
// object.x.call();
// object.y();
// object.z.call();
// object.a.call();

server = "asdfasdfasdfasdfasf"

function handleClick(){
    console.log("handleClick");
    console.log(server);
}

handleClick()