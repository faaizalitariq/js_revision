// Create a function that accepts an array of numbers and returns their total sum.


function sumThemAll (arr) {
    let res = 0
    for (const i of arr) {
        res += i
    }

    return res
}

console.log(sumThemAll([1,2,3,4,5,6,7,8,9,10]))


/**
 * 
 * @param {Array} arr 
 */
function sumThemAlll (arr) {
    let res = 0
    arr.forEach((num, index) => {
        res +=num
    })

    return res
}

console.log(sumThemAlll([1,2,3,4,5,6,7,8,9,10]))