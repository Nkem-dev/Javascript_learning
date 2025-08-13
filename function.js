// function are reusable block of code that can perform a specific task when the function is called or invoked.
// syntex for a function
// function favouriteColor(parameter) { // function declaration
    // code to be executed
// }

function calc(a, b) {
    return a + b; //returns a result
}

console.log(calc(3, 4));


function noName() {
    console.log('No return on this function')
}
console.log(noName()); // undefined, because no return value is specified


// variables declared inside a function using let or const are only accessible inside the function.
function myHouse() {
    let myHouse = "big";
    console.log(myHouse);
}

myHouse();
console.log(myHouse); //wont work because you can't access it outside

// ways to declare a function
// function expression
// function declaration

// function expression assigns a function to a variable
const greetMe = function (c) {
    return `Goodmorning ${c} `;
}
greetMe();
console.log(greetMe('Nkem'));

