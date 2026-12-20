// Q2. Variable behaviour

// Create one variable using let and another using const.
// - Change the value of the let variable.
// - Try changing the const variable.
// - Observe what happens.
// Explain the difference in your own words.


let Junaid = {"name": "Junaid Iqbal", "age": 25}

console.log(Junaid.name)

Junaid.name = "Junaid Iqbal Pookie ^,^"

console.log(Junaid)

Junaid = 10

console.log(Junaid)

const Junaid_Iqbal = {"name": "Junaid Iqbal", "age": 25}

Junaid_Iqbal.name = "SeaShell"

console.log(Junaid_Iqbal)

Junaid_Iqbal = 100

console.log(Junaid_Iqbal)


// ok so I set two variables, well 1 var and 1 const of same dict(object is js) and updated a key value and it worked for the let variable, and it also updated for the const one, but when I tried to update the value type I mean first they both were dict I could update let var to another datatype, for example 10 from object it worked but for the const it said TypeError Assignment to constant variable, So I learned something new here what const means actually.
