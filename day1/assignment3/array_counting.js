// Q14. Array-independent counting

// Print all even numbers between 1 and 50.

// Also count how many even numbers were found.


function arrayCounting(num1, num2) {
    let resultCount = 0
    for (num1; num1 <=num2; num1++) {
        if (num1 % 2===0) {
            resultCount+=1
            console.log(`found an even number: ${num1}`)
        }
    }
    return resultCount
}


let totalEvens = arrayCounting(1, 50)

console.log(totalEvens)