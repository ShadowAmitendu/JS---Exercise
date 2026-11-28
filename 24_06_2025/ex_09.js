// QUESTION: 9. Fibonacci series using recursive function
// SOLUTION:
// Note: Plain recursion runs in O(2^n) time; use memoization or an iterative loop for larger values of n.

function fibonacci(n) {
	if (n <= 1) return n;
	return fibonacci(n - 1) + fibonacci(n - 2);
}

for (let i = 0; i < 5; i++) {
	console.log(fibonacci(i));
}
