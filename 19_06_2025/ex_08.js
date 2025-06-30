// Question: 8. SetTimeout: Write a function to display a countdown from 10 to 1, with each number displayed after a 1 - second delay.

function countdown(n) {
    for (let i = n; i >= 1; i--) {
        setTimeout(() => console.log(i), (n - i) * 1000);
    }
}

countdown(10); // Prints 10 to 1 one by one each second

