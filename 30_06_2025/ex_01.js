// Question: 1. Why are callbacks used in JavaScript?
// Solution: Callbacks are functions passed as arguments to other functions and are executed after the main function completes. They are used to handle asynchronous operations like reading files, making API calls, or waiting for a timer.

function greet(name, callback) {
	console.log("Hi " + name);
	callback();
}

function sayBye() {
	console.log("Bye!");
}

greet("Alice", sayBye);
