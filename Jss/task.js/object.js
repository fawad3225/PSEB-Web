//1. Create an object car with properties make, model, and year. Print each property.

// let car = {
//   make: "Toyota",
//   model: "Corolla",
//   year: 2024,
// };

// document.writeln("Make: " + car.make + "<br>");
// document.writeln("Model: " + car.model + "<br>");
// document.writeln("Year: " + car.year);

// 2. Create an object person with properties firstName and lastName. Write a function to display the full name.

// let person = {
//   firstName: "Muhammad",
//   lastName: "Fawad",
// };

// function displayName() {
//   document.writeln("Full Name: " + person.firstName + " " + person.lastName);
// }

// displayName();

//3.Create an object student with properties like name, age, and marks (an array of subject marks).
// Write a function calculateAverage() to calculate the average marks.
// Display the student details and average marks.
let Student = {
  Name: "Fawad",
  age: 23,
  marks: [23, 25, 26, 28],
};
function calculateAverage() {
  let total = 0;

  for (let i = 0; i < Student.marks.length; i++) {
    total += Student.marks[i];
  }

  let average = total / Student.marks.length;

  return average;
}
document.writeln("Student Name: " + Student.Name);
document.writeln("<br> Student Age: " + Student.age);
document.writeln("<br> Student Marks: " + Student.marks);
document.writeln("<br> Average Marks: " + calculateAverage());
