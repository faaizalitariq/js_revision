// Q5. Simple calculator

// Create two variables containing numbers.

// Calculate and print:
// - Addition
// - Subtraction
// - Multiplication
// - Division
// - Remainder


function calculator(a, b, action) {
    if (action === 'sum'){
        return a + b
    }
    else if (action === 'subtract') {
        return a - b
    }
    else if (action === 'multiply') {
        return a * b
    }
    else if (action === 'divide') {
        return a / b
    }
    else {
        console.log("Invalid action please choose sum, subtract, multiply, or divide")
    }
}


console.log(calculator(10, 2, 'bee'))