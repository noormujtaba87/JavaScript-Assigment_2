// Data types
let name = "Mujtaba";
let age = 20;
let isStudent = true;
let score;
let emptyVal = null;

// Check types
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof score);
console.log(typeof emptyVal);

// Type conversion
let num = Number("25");
let str = String(100);
let bool = Boolean("true");

console.log(num, typeof num);
console.log(str, typeof str);
console.log(bool, typeof bool);

// Practice task
let invalid = Number("abc");
console.log(invalid, typeof invalid); 

console.log(Boolean(0)); 
console.log(Boolean(1)); 
