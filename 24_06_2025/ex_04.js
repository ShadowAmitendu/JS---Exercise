// QUESTION: 4. What is the purpose of the async/await syntax in JavaScript?
// SOLUTION: Pause its execution and wait for a Promise to resolve before continuing.

async function fetchData() {
	try {
		let response = await fetch(
			"https://jsonplaceholder.typicode.com/posts/1"
		);
		let data = await response.json();
		console.log("Data:", data);
	} catch (error) {
		console.error("Fetch error:", error);
	}
}

fetchData();
