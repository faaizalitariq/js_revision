// balance = 10000
// Create a function that declares another variable named balance inside it and changes its value.

// After calling the function, check whether the global balance changed.

// Explain why.

let balance = 10000

function test () {
    let balance = 200
    console.log(balance, '1')

    balance = balance - 100
    console.log(balance, '2')
}
test()
console.log(balance, '3') // function only worked with it's local vars, the check proceedure is like first inside function then go outside if it couldn't find inside function, so it could find balance locally inside function hence global one is safe
