// Error 1 (grade.html, Line 19): Script src pointed to "grades.js" instead of "grade.js".
// Error 2 (grade.html, Line 9): onsubmit="checkMark()" did not return false, causing form submission to reload the page and clear the result.
// Error 3 (grade.html, Line 17): onclick="showtable()" had lowercase 't', whereas the function is showTable().
// Error 4 (grade.js, Lines 2-3): Missing '=' assignment operator in `let name = ...` and `let mark = ...`.
// Error 5 (grade.js, Line 3): Typo `["mark")` used a closing parenthesis instead of a closing bracket `["mark"]`.
// Error 6 (grade.js, Line 4): Assignment `name = ""` used '=' instead of comparison '==='.
// Error 7 (grade.js, Line 7): `isNan(mark)` had wrong casing; standard JavaScript is `isNaN(...)`.
// Error 8 (grade.js, Line 11): Condition `mark < 0 && mark > 100` is logically impossible; it must be `mark < 0 || mark > 100`.
// Error 9 (grade.js, Lines 19-27): Missing ')' on `else if (mark >= 50)`, missing '=' in `grade = "F"`, and lowercase `'c'`.
// Error 10 (grade.js, Lines 28-30): `getElementByID` had wrong casing, missing quotes around `" got grade "`, and `style.colour` used British spelling instead of `style.color`.
// Error 11 (grade.js, Lines 38-39): Loop started at `i = 1` instead of `i = 0` (skipping grade A) and closed `</table>` inside the loop.
// Error 12 (grade.js, Line 43): `innerHtml` had wrong casing (`innerHTML`) and was placed outside `showTable()`.

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markInput = document.forms["gradeForm"]["mark"].value.trim();

  // Check for empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Part 2 (Item 5): Check for empty mark before numeric/range validation
  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check for non-numeric mark
  if (isNaN(Number(markInput))) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = Number(markInput);

  // Check for out-of-range mark (0-100)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine letter grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  // Part 2 (Item 6): Set result colour according to grade (green for A/B, orange for C, red for F)
  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Part 2 (Item 8): Display the date and time when the grade was checked
  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  return false;
}

// Part 2 (Item 7): Generate a random whole number from 0 to 100 and place it in the mark field
function generateRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}