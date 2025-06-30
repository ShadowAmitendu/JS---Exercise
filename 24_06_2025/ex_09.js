// QUESTION: 9. Fibonacci series using recursive function
// SOLUTION:

function fibonacci(n) {
	if (n <= 1) return n;
	return fibonacci(n - 1) + fibonacci(n - 2);
}

for (let i = 0; i < 25; i++) {
	console.log(fibonacci(i));
}
