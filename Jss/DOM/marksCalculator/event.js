let btn = document.getElementById("calculate");

// Adding event listener
btn.addEventListener("click", function () {
  // Get input values and convert them into numbers
  let eng = Number(document.getElementById("en").value);
  let comp = Number(document.getElementById("cm").value);
  let math = Number(document.getElementById("math").value);

  // Check input values
  if (
    document.getElementById("en").value === "" ||
    document.getElementById("cm").value === "" ||
    document.getElementById("math").value === "" ||
    eng < 0 ||
    eng > 100 ||
    comp < 0 ||
    comp > 100 ||
    math < 0 ||
    math > 100
  ) {
    alert("Please enter valid marks between 0 and 100.");
    return;
  }

  // Call function and receive three results
  let result = CalculateResult(eng, comp, math);

  // Display result on a new document
  document.open();

  document.writeln(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Student Result</title>

            <style>
                body {
                    font-family: Arial;
                    background-color: #f0f4f8;
                    text-align: center;
                    padding: 50px;
                }

                .result {
                    background-color: white;
                    max-width: 400px;
                    margin: auto;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px gray;
                }

                h1 {
                    color: #2563eb;
                }

                p {
                    font-size: 18px;
                    margin: 20px;
                }
            </style>
        </head>

        <body>

            <div class="result">
                <h1>Student Result</h1>

                <p>Total Marks: ${result[0]} / 300</p>

                <p>Percentage: ${result[1].toFixed(2)}%</p>

                <p>Grade: ${result[2]}</p>
            </div>

        </body>
        </html>
    `);

  document.close();
});

// Function to calculate total, percentage and grade
function CalculateResult(eng, comp, math) {
  let total_Marks = eng + comp + math;

  let percentage = (total_Marks / 300) * 100;

  let grade;

  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else if (percentage >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  return [total_Marks, percentage, grade];
}
