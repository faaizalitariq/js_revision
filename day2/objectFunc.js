// Q8. Object function

// Create a function that accepts this user object:
// {
//     name: "Junaid",
//     age: 22,
//     city: "Noorpur"
// }

// Return a sentence describing the user.


/**
 * 
 * @param {object} userInfoObject 
 * @returns {string}
 */
function describeUser (userInfoObject) {
    return `${userInfoObject.name} is ${userInfoObject.age} years old, and she lives in ${userInfoObject.city}.`
}


let userdata = {
    "name": "Junaid",
    "age": 25,
    "city": "Noorpur"
}


console.log(describeUser(userdata))