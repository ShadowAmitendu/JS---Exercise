// QUESTION: 10. How do you pass a function as a callback?
// SOLUTION:

function greet(name, callback) {
	console.log("Hello, " + name);
	callback();
}

function sayGoodbye() {
	console.log("Goodbye!");
}

greet("Alice", sayGoodbye);
