// QUESTION: 8. How do you handle errors in an async function?
// SOLUTION:
// Note: api.example.com is a placeholder URL so this triggers the catch block.
// In production, also check `if (!response.ok)` because fetch() only rejects on network failures, not HTTP 4xx/5xx responses.
async function getData() {
	try {
		let response = await fetch("https://api.example.com/data");
		let data = await response.json();
		console.log(data);
	} catch (error) {
		console.error("Error caught:", error);
	}
}

getData();
