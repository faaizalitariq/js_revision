// Q7. Find the largest number

// Create a function that accepts an array and returns its largest number.

// Don't use Math.max().

/**
 * 
 * @param {Array} numList 
 * @returns {number}
 */
function findMax (numList) {
    let maxNum = numList[0]
    for (const i of numList) {
        if (i > maxNum) {
            maxNum = i
        }
    }

    return maxNum
}

// arr = [1,4,2,20,15,21,41,25]
arr = [-5,-20,-23,-19]
console.log(`the max num in ${arr} is ${findMax(arr)}`)