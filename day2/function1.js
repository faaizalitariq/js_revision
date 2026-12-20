// Part 1: Function fundamentals
// Q1. Function declaration

// Create a function that accepts two numbers and returns their sum.


function add(num1, num2) {
    return num1 + num2;
};

console.log(`here is the sum: ${add(10, 25)}`) // here is the sum: 35

// Q2. Function expression

// Create the same function using a function expression.
// - Call it normally.
// - Try calling it before its declaration.
// - Observe what happens. // cannot access greeter before initialization

let greeter = (name) => {return `Hello ${name}`}

console.log(greeter('Junaid Iqbal'))




// Q4. Default parameters

// Create a greeting function accepting:
// - name
// - greeting, default value "Hello"
// Test it with and without the second argument.


let greeter2 = (name2, greeting='Salam') => {
    return `${greeting} ${name2}`
};


console.log(greeter2('Ayesha'))
console.log(greeter2('Fatima', 'Helloooo'))
