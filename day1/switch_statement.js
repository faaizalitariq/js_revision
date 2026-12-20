// Q10. Switch statement

// Create a variable representing a day number (1–7).

// Use switch to print the corresponding weekday.

// Handle invalid numbers.


function weekDay(day_num) {

switch (day_num) {
    case 1:
        return "it's Monday";
    case 2:
        return "it's Tuesday";
    case 3:
        return "it's Wednesday";
    case 4:
        return "it's Thursday";
    case 5:
        return "it's Friday";
    case 6:
        return "it's Saturday";
    case 7:
        return "it's Sunday Hurray!!"
    default:
        return "Invalid Day Number"
}
}


console.log(weekDay(7)) // it's Sunday Hurray!!
console.log(weekDay(8)) // Invalid Day Number
console.log(weekDay(1)) // it's Monday
// I know the diff between returning and directly printing instead of returning. In one question before I printed for one thing I remember that was inconsistency but I knew what it meant. and skipping the grade and even odd I can do them they are simple.
