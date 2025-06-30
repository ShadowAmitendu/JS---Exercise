// Question: 6. Function that generates random numbers until one is divisible by 7
// Solution:
function generateUntilDivisibleBy7() {
	let num;
	do {
		num = Math.floor(Math.random() * 100) + 1;
		console.log(num);
	} while (num % 7 !== 0);
	console.log("Found a number divisible by 7:", num);
}

generateUntilDivisibleBy7();
