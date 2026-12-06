//1. Create a function to calculate the square of a number.
// let a = prompt("Enter the number");
// let answer = Square(a);
// function Square(a) {
//   let answer = a * a;
//   return answer;
// }
// document.writeln(`The square of ${a}: ${answer}`);

//2. Write a function that takes two numbers as input and returns their product.
// let num1 = +prompt("Enter first number");
// let num2 = +prompt("Enter second number");

// let ans = Product(num1, num2);
// function Product(a, b) {
//   return a * b;
// }
// document.writeln(`The product of ${num1} and ${num2}: ${ans}`);

//3. Write a function isEven() that checks if a number is even or odd.
// function isEven() {
//   if (num1 % 2 === 0) {
//     return `${num1} is Even number`;
//   } else {
//     return `${num1} is Odd number`;
//   }
// }
// let result = isEven(num1);

// document.writeln(`${result}`);

// 4. Write a function that takes an array of numbers and returns the largest number.
let arr = [1, 2, 3, 4, 5];
function largestNumber(arr) {
  let sum = 0;
  for (let i = 0; i <= 4; i++) {
    sum = sum + arr[i];
  }
  return sum;
}
let result = largestNumber(arr);
document.writeln(`The sum is ${result}`);
