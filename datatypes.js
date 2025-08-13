"use strict";
// 2 types of datatypes
// 1. Primitive datatypes
// 2. Reference  or non-primitive datatypes

// primitive
// 1. String
const myName = "KC";
// typeof operator is used to check the type of a value in a variable.
console.log(typeof myName);

// 2. Number
const myAge = 30;
console.log(typeof myAge);

// 3. Boolean
const isStudent = true;
console.log(typeof isStudent);

// 4. null
const myNull = null;

// 5. symbol

// 6. undefined
let  mySchool;  
console.log(typeof mySchool); 

// 7. BigInt
const myBigInt = 123456789012345678901234567890123456789;


// non-primitive datatypes or reference
// 1. Object
// 2. Array

const hello = {
    name: "Nkemjika",
    age: 30,
    isStudent: true,
}


const people = [
    {
        name: 'Nkemjika',
        age: 30,
        isStudent: true,
        school: 'University of Lagos',
    }
];


const colors = ['red', 'green', 'blue', 'yellow'];
console.log( colors); 

// function declaration is hoisted fully without errors by calling the function without declaring it first.
sayHi();
function sayHi() {
    console.log('Hello, World!');  
}