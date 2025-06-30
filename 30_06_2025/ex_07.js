// QUESTION: 7. Function to display messages after 3, 2, and 1 second sequentially
// SOLUTION:
function showMessages() {
	setTimeout(() => {
		console.log("First message after 3 seconds");

		setTimeout(() => {
			console.log("Second message after 2 more seconds");

			setTimeout(() => {
				console.log("Third message after 1 more second");
			}, 1000);
		}, 2000);
	}, 3000);
}

showMessages();
