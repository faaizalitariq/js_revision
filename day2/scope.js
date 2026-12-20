// Q10. Global vs local scope

// Create a global variable username.

// Inside a function, create another variable called age.

// Try accessing both variables:
// - Inside the function.
// - Outside the function.
// Observe what happens.

let username = 'Junaid'

function greeter () {
    let name = 'ali'
    console.log(`Hi cutie ${username}`)
    console.log(name)
}
greeter()

// console.log(name) //cannot access outside, name has scope inside function only as declared inside.


// Q11. Block scope

// Experiment with let, const and var inside an if block.

// Which variables can you access outside the block?

if (2 === 2) {
    let a = 'ali'
    var b = 'Faaiz'
    const c = 'Junaid'
}

console.log(b) // ok so cannot access a, and c but can access var.. which is b