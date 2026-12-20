// Use setTimeout() to print:
// Starting...
// Processing...
// Completed!

// Each message should appear after a one-second delay from the previous message.


setTimeout(() => {
    console.log('Starting...')
}, 1000)
setTimeout(()=> {
    console.log('Processing...')
}, 2000)
setTimeout(()=> {
    console.log('Completed!')
}, 3000) // ok so learned how to use setTimeout from docs but don't understand when I put 1000 in all three they wait for 1 sec and just get printed all at once.. because for all of them 1 sec counter over in very first sec? why is that? shouldn't it be line by line?
