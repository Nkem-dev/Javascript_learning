// Type coercion is the datatype changes that javascript does behind the scene
// it works with +
// also works with - but 
const a = 3;
const b ="3";
// turns a number to a string
const finalNum = a + b; 
console.log(finalNum); //33
// it would ouput 33 because Javascript has converted the 3 that is a number to a string automatically.


// - converts a string to a number and performs the substraction
const finalNum2 = a - b;
console.log(finalNum2); //0
