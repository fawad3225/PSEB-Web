//1. Asynchronous Programming
// console.log("One");
// console.log("Two");

setTimeout(() => {
  // console.log("hello from Async"); //callback in Asynchronous
}, 2000);

// console.log("three");

//2. Callback Functions in synchronous Programming
function greet(name) {
  console.log(`hello ${name}`);
}
function processUser(callback) {
  callback("Fawad");
}
// processUser(greet);

//3. callback hell --> Callback Hell occurs when multiple callbacks are nested inside one another, making the code difficult to read, understand, and maintain.
// function getData(dataID, getNextData) {
//   setTimeout(() => {
//     console.log(`data ${dataID}`);
//     if (getNextData) {
//       getNextData();
//     }
//   }, 2000);
// }
// getData(1, () => {
//   //getting data 2
//   getData(2, () => {
//     //getting data 3
//     getData(3, () => {
//       //getting data 4
//       getData(4);
//     });
//   });
// });

//fetch api()
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  // .then((data) => console.log(data));
  .then((data) => {
    for (let index = 0; index < data.length; index++) {
      const element = data[index].name;
      // console.log(element);
      document.writeln(`${element} <br>`);
    }
  });
console.log(1);
