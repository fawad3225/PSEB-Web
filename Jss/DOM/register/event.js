//adding eventListeners to regitration form ---> when we click on button student details are displayed on UI
let btn = document.getElementById("register");

btn.addEventListener("click", () => {
  //get input user
  let first_name = document.getElementById("fn").value;
  let last_name = document.getElementById("ln").value;
  let CNIC = document.getElementById("cn").value;

  // Get selected gender
  let gender = document.querySelector('input[name="gender"]:checked');

  // Get selected courses
  let courses = [];

  if (document.getElementById("html").checked) {
    courses.push("HTML");
  }

  if (document.getElementById("css").checked) {
    courses.push("CSS");
  }

  if (document.getElementById("js").checked) {
    courses.push("JavaScript");
  }
  document.writeln(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Student Details</title>

        <style>
            body {
                font-family: Arial;
                background-color: lightgray;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
            }

            #container {
                width: 400px;
                background-color: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 0 10px gray;
            }

            h2 {
                text-align: center;
                color: darkblue;
            }

            p {
                font-size: 18px;
                margin: 15px 0;
            }
        </style>

    </head>

    <body>

        <div id="container">

            <h2>Student Registration Details</h2>

            <p>First Name: ${first_name}</p>

            <p>Last Name: ${last_name}</p>

            <p>CNIC: ${CNIC}</p>

            <p>Gender: ${gender ? gender.value : "Not selected"}</p>

            <p>Courses: ${courses.length > 0 ? courses.join(", ") : "Not selected"}</p>

        </div>

    </body>
    </html>
    `);
});
