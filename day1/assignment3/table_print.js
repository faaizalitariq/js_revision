// Q12. Multiplication table

// Take a number and print its multiplication table from 1 to 10.

function printTable(inputNumber) {
    for (i=1; i <11; i++) {
        console.log(inputNumber, "x" ,i ,"=", inputNumber*i)
    }
}

printTable(17)