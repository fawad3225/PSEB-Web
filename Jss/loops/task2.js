// Rock Scissor and paper game


let user = prompt("Choose Rock, Paper, or Scissors:");

let computerNumber = Math.floor(Math.random() * 3);

let computer;

if (computerNumber === 0) {
  computer = "rock";
} else if (computerNumber === 1) {
  computer = "paper";
} else {
  computer = "scissors";
}

user = user.toLowerCase();

document.writeln("Your Choice: " + user + "<br>");
document.writeln("Computer Choice: " + computer + "<br>");

if (user === computer) {
  document.writeln("Match Draw!");
} else if (user === "rock" && computer === "scissors") {
  document.writeln("You Win! Rock beats Scissors.");
} else if (user === "paper" && computer === "rock") {
  document.writeln("You Win! Paper beats Rock.");
} else if (user === "scissors" && computer === "paper") {
  document.writeln("You Win! Scissors beats Paper.");
} else if (user === "rock" || user === "paper" || user === "scissors") {
  document.writeln("Computer Wins!");
} else {
  document.writeln("Invalid Choice! Please enter Rock, Paper, or Scissors.");
}
