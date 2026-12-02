//number guesing game

// document.writeln(`your guess number is: ${guess} <br>`);
// document.writeln(`system_suggested_number: ${system_suggested_number} <br>`);

//do-while
// let guess;
// let system_suggested_number = 10;
// do{
//     guess = +prompt("Enter Your guess number!");
//     document.writeln(`your guess number is: ${guess} <br>`);
// }while(
//     guess !== system_suggested_number
// );

let system_suggested_number = Math.round(Math.random() * 10);
document.writeln(`system_suggested_number: ${system_suggested_number} <br>`);

let guess;
do {
  guess = +prompt("Enter Your guess number!");
  //   document.writeln(guess === system_suggested_number ? "You Win" : "you loss");
  if (guess < system_suggested_number) {
    document.writeln("your guess number is less! <br>");
  } else if (guess > system_suggested_number) {
    document.writeln("your guess number is greater! <br>");
  } else {
    document.writeln("Both number is same! <br>");
  }
} while (guess !== system_suggested_number);
