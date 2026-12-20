// Simple ATM simulation
// Imagine you're building a very basic ATM.

// Your program should:
// 1. Start with a balance of Rs. 10,000.
// 2. Have a withdrawal amount.
// 3. Check whether the withdrawal amount is valid.
// 4. Reject withdrawals greater than the available balance.
// 5. Reject zero or negative withdrawal amounts.
// 6. Deduct the amount if valid.
// 7. Print the remaining balance.
// Bonus: Add a daily withdrawal limit of Rs. 5,000.


// ok so I didn't knew how to take input so ammmm there are workarounds for input, I don't want to get into yet.

let currentBalance = 10000
let dailyLimitLeft = 5000

let amount = 10000

if (amount > 0){
    if (amount <= currentBalance) {
        if (dailyLimitLeft > amount){
            dailyLimitLeft -= amount
            currentBalance -= amount
            console.log(`amount: ${amount} withdrawal successful!`)
            console.log(`remaining balance: ${currentBalance} and today's widhrawal limit left: ${dailyLimitLeft}`)
        }
        else {
            console.log(`withdrawal amount greater than withdrawal limit for today, today's limit left: ${dailyLimitLeft}`)
        }
    }
    else {
        console.log(`withdrawal amount greater than current balance please try again, current balance: ${currentBalance}`)
    }
}
else {
    console.log(`withdraw amount cannot be zero`)
}

// amount = 100
// node bonus_challenge/atm.js                                                                                   □ learning JS/day1 22:35
// amount: 100 withdrawal successful!
// remaining balance: 9900 and today's widhrawal limit left: 4900


// amount = 10000
//  node bonus_challenge/atm.js                                                                                   □ learning JS/day1 22:44
// withdrawal amount greater than withdrawal limit for today, today's limit left: 5000
