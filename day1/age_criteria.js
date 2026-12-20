// Q6. Age eligibility

// Write a program that checks someone's age:
// - Below 13 → Child
// - 13–17 → Teenager
// - 18–59 → Adult
// - 60 or above → Senior citizen

function ageEligibilityCheck(age) {
    if (age < 13){
        console.log("age is", age, "Child")
    }
    else if (age > 13 && age <= 17){
        console.log("age is", age, "Teenager")
    }
    else if (18 <= age && age <= 59){
        console.log("age is", age, "Adult")
    }
    else if (age >= 60) {
        console.log("age is",age , "Senior citizen")
    }
}

ageEligibilityCheck(99)
ageEligibilityCheck(60)

ageEligibilityCheck(40)
ageEligibilityCheck(25)
ageEligibilityCheck(17)
ageEligibilityCheck(9)


