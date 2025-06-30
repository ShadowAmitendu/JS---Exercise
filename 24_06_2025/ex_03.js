// QUESTION: 3. JavaScript program to check if a given string is a valid JSON string
// Solution:

function isValidJSON(str) {
	try {
		JSON.parse(str);
		return true;
	} catch (e) {
		return false;
	}
}

console.log(isValidJSON('{"name":"John"}'));
console.log(isValidJSON('{name:"John"}'));
