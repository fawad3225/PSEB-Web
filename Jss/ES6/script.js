//spread operator
let arr = [1, 2, 3, 4];
console.log(arr);
console.log(typeof arr);

console.log(...arr, 5, 6);

//rest operator
function showNames(...names) {
  console.log(names);
}
showNames("Alice", "Bob", "Charlie");
