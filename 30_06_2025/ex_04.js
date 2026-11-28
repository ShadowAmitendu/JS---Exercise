// QUESTION: 4. Function to return common elements between two arrays
// SOLUTION:
// Note: Preserves duplicates if arr1 contains repeated matching elements (wrap result or arr1 with `new Set(...)` to deduplicate).

function getCommonElements(arr1, arr2) {
	return arr1.filter(element => arr2.includes(element));
}

console.log(getCommonElements([1, 2, 3], [2, 3, 4]));
