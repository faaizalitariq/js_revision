// Q15. FizzBuzz

// Print numbers from 1 to 100:
// - Divisible by 3 → Fizz
// - Divisible by 5 → Buzz
// - Divisible by both → FizzBuzz
// - Otherwise → Print the number.
// This is a classic programming interview exercise.

function fizzBuzz(){
    for (i=1; i<101; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log('FizzBuzz')
        }
        else if (i % 3 === 0) {
            console.log("Fizz")
        }
        else if (i % 5 === 0) {
            console.log("Buzz")
        }
        else {
            console.log(i)
        }
    }
}

fizzBuzz()