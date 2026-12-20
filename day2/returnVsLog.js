// Q5. Return vs console.log

// Create two functions:
// - First calculates the square of a number and prints it.
// - Second calculates the square and returns it.
// Now use both results in another calculation. Observe the difference.


function squareOfNumber1 (num) {
    console.log(`square of ${num} is ${num**2}`)
}

result1 = squareOfNumber1(5) // will directly print it, can't use the output value like... as a value


function squareOfNumber2 (num) {
    return num ** 2
}


result2 = squareOfNumber2(4) + 4 // see now when it returns a value I can further use it, the previous one just logs returns nothing
console.log(result2)