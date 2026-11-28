// Question: 3. Given an array of numbers[1, 2, 3, 4, 5], use the reduce() method to calculate the factorial of all numbers in the array.
// Note: Multiplying [1, 2, 3, 4, 5] via reduce() computes 5! = 120; for an arbitrary array, this computes the product of all elements.

const nums = [1, 2, 3, 4, 5];
const factorial = nums.reduce((acc, val) => acc * val, 1);
console.log(factorial); // 120
