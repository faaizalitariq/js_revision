// Build a calculator using functions.

// Requirements:
// - Addition
// - Subtraction
// - Multiplication
// - Division
// - Remainder
// Create a main function that accepts two numbers and an operation function as arguments.

// Hint: Combine arrow functions, callbacks and return values.

function calculator (num1, num2, operation) {
    return operation(num1, num2)
}

function sum(num1, num2) {
    return num1 + num2
}

function subtract (num1, num2) {
    return num1 - num2
}

function multiply (num1, num2) {
    return num1 * num2
}

function divide (num1, num2) {
    return num1 / num2
}

function remainder (num1, num2) {
    return num1 % num2
}

const rem = calculator(10, 3, remainder)

console.log(`result is: ${rem} for remainder`)

const add = calculator(10, 3, sum)

console.log(`result is: ${add} for sum`)

const mul = calculator(10, 3, multiply)

console.log(`result is: ${mul} for multiply`)

const division = calculator(10, 3, divide)

console.log(`result is: ${division} for divide`)

// result is: 1 for remainder
// result is: 13 for sum
// result is: 30 for multiply
// result is: 3.3333333333333335 for divide