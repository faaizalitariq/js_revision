
// Create functions that:
// 1. Calculate the total salaries.
// 2. Return the employee with the highest salary.


const employees = [
    { name: "Ali", salary: 50000 },
    { name: "Abeeha", salary: 70000 },
    { name: "Junaid", salary: 90000 },
    { name: "Ayesha", salary: 40000 }
];

function SalaryCounter (arr) {
    let totalSalary = 0
    let mostPaidEmployee = null
    let maxSalary = 0
    for (i of arr) {
        totalSalary += i.salary
        if (i.salary > maxSalary) {
            maxSalary = i.salary
            mostPaidEmployee = i
        }
    }
    return [totalSalary, mostPaidEmployee]
}

let [total_salary, most_paid_employee] = SalaryCounter(employees)

console.log('total salaries paid are:', total_salary)
console.log('employee with highest salary is', most_paid_employee)