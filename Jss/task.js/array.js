//1. Declare an array of colors. Add a new color to the end and remove the first color.
// let arr = ["Red", "Blue", "Yellow", "Green"];
// arr.push("Orange");
// document.writeln(arr);

//2. Create an array of numbers and find the sum of all numbers using a loop.
// let arr = [1, 2, 3, 4, 5];
// let sum = 0;
// for (let i = 0; i <= 4; i++) {
//   sum = sum + arr[i];
// }
// document.writeln(`The sum is: ${sum}`);

//3. Create an array of student names. Use a loop to print each name.
// let arr = ["Fawad", "Ijaz", "Abdullah", "Shayan"]
// for (let i = 0; i<4; i++){
//     document.writeln(`${arr[i]}<br>`)
// }

//4. Write a program to reverse the elements of an array without using any built-in methods.

let arr = [10, 20, 30, 40, 50];

let reversed = [];

for (let i = arr.length - 1; i >= 0; i--) {
  reversed[reversed.length] = arr[i];
}

document.writeln("Original Array: " + arr);
document.writeln("<br>Reversed Array: " + reversed);


