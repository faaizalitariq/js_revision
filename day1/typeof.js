// Q3. Type checking

// Create five variables with different data types.

// Print their values and types using typeof.

let a = "Ali" //string

console.log(typeof a)

let b = 11 //int

console.log(typeof b)

let c = {"name": "Junaid Iqbal"} //object

console.log(typeof c)

let d = 10.02 // float??

console.log(typeof d)

// ok so float int all are just number in js got it

let e = true

console.log(typeof e)


let f = [1,2,3,'Faaiz', 'Junaid Iqbal'] // well I thought this would be a array maybe but it's object ok..

console.log(typeof f)

console.log(f[0])


let g = null

console.log(typeof g) // it's an object.. and I searched it's a Js lagacy bug waooo :)


let h = undefined

console.log(typeof h)

let i = 10/0

console.log(typeof i)
console.log(i)


function sum(a, b) {
    return a + b;
};

res = sum(2,4)

console.log(res)

console.log(typeof sum)
