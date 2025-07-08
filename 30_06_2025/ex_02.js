// QUESTION: 2. JavaScript program to sort an array of numbers in ascending order
// SOLUTION:
const numbers = [12, 5, 8, 1, 45, 23];

numbers.sort(function (a, b) {
	return a - b;
});

console.log("Sorted array :");
console.log(numbers);
