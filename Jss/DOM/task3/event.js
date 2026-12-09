// Access button
let btn = document.getElementById("changeColor");

// Access boxes
let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");
let box3 = document.getElementById("box3");

// Function to generate random color
function randomColor() {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);

  return `rgb(${red}, ${green}, ${blue})`;
}

// Add click event
btn.addEventListener("click", () => {
  box1.style.backgroundColor = randomColor();

  box2.style.backgroundColor = randomColor();

  box3.style.backgroundColor = randomColor();
});
