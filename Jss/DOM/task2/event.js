// Accessing buttons
let btn1 = document.getElementById("green");
let btn2 = document.getElementById("red");
let btn3 = document.getElementById("blue");

// Accessing boxes
let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");
let box3 = document.getElementById("box3");

btn1.addEventListener("click", () => {
  box1.style.backgroundColor = "rgba(0, 128, 0, 0.711)";
});

btn2.addEventListener("click", () => {
  box2.style.backgroundColor = "rgba(255, 0, 0, 0.323)";
});

btn3.addEventListener("click", () => {
  box3.style.backgroundColor = "rgba(0, 0, 255, 0.608)";
});
