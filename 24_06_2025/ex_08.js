// QUESTION: 8. How do you handle errors in an async function?
// SOLUTION:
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
