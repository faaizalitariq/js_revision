// Q13. Understanding callbacks

// Create a function called processNumber that accepts:
// - A number.
// - Another function as an argument.
// The second function should perform an operation on the number.

// Test it with two different operations.

function processNumber (num, func) {
    let res = func(num)
    return res
}

function getSquare (num) {
    return num ** 2
}

function getCube (num) {
    return num ** 3
}

console.log(processNumber(5, getSquare))
console.log(processNumber(5, getCube))
