// Q13. Sum of numbers

// Calculate the sum of all numbers from 1 to 100.

// Don't calculate it manually.


function sumItAll(inputNumber) {
    let resultSum = 0
    for (i=0; i<=inputNumber; i++){
        resultSum+=i
    }
    return resultSum
}

console.log(sumItAll(5))