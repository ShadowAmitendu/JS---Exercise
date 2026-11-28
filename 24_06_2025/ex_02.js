// 2. Write a JavaScript function to find the maximum sum of a subarray within an array.
// Uses Kadane's algorithm in O(n) time and O(1) space.
// Note: Assumes a non-empty array (returns undefined if arr is empty).

function maxSubarraySum(arr) {
	let maxSum = arr[0],
		currentSum = arr[0];
	for (let i = 1; i < arr.length; i++) {
		currentSum = Math.max(arr[i], currentSum + arr[i]);
		maxSum = Math.max(maxSum, currentSum);
	}
	return maxSum;
}
console.log(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
