// Question: 5. Create a JavaScript Array of object with some key values after that print the objects and then add another key value all of the objects and print the objects with new key value again

let students = [
    { name: "Amit", age: 21 },
    { name: "Parag", age: 22 }
];


console.log("Before:", students);

students = students.map(student => {
    return { ...student, grade: "A" };
});

console.log("After:", students);
