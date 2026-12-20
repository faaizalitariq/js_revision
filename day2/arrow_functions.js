// Q3. Arrow functions

// Create three arrow functions:
// - Subtract two numbers.
// - Multiply two numbers.
// - Check whether a number is even.

const subtract = (a,b) => a - b;

console.log(subtract(10,5))

const multiply = (a, b) => a * b;

console.log(multiply(10,2))


const checkEven = a => {
    if (a % 2 === 0) {
        return `${a} is even`
    }
    else {
        return `${a} is odd`
    }
}

console.log(checkEven(25))