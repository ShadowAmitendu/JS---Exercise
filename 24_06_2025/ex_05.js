// QUESTION: 5. JavaScript function to check if a number is a power of two
// SOLUTION:

function isPowerOfTwo(n) {
	return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(8));
console.log(isPowerOfTwo(10));
