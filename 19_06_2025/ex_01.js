// Question: 1. Given an array of numbers [1, 2, 3, 4, 5, 6], use the filter() method to create a new array with only the even numbers.

const nums = [1, 2, 3, 4, 5, 6];
const evens = nums.filter((n) => n % 2 === 0);
console.log(evens);
