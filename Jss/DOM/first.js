// console.log((document.title = "DOM")); // Shows the page title
// console.log(document.URL); // Shows the page URL
// console.log(document.body); // Shows the body element
// console.log(document.head); // Shows the head element
// console.log(document.images); // Shows all images on the page
// console.log(document.links); // Shows all links on the page
// document.body.innerHTML += "<h2>Welcome to JavaScript DOM!</h2>";

// 1. Using getElementById()
function changeName() {
  let name = document.getElementById("heading");

  name.innerText = "Muhammad Fawad";
}

// 2. Using getElementsByClassName()
function changeEducation() {
  let education = document.getElementsByClassName("info");

  education[0].innerText = "BS Software Engineering";

  education[1].innerText = "University of Peshawar";
}

// 3. Using getElementsByTagName()
function changeSkills() {
  let skills = document.getElementsByTagName("p");

  skills[5].innerText = "React.js";

  skills[6].innerText = "Node.js";

  skills[7].innerText = "MongoDB";
}
