
// grade.js - grade for a score from 0 to 100

// სტუდენტის ქულა
const score = 87;

// შეფასების შესანახი ცვლადი
let grade;

// ქულის მიხედვით შეფასების განსაზღვრა
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 51) {
  grade = "D";
} else {
  grade = "F";
}

// ჩააბარა თუ არა სტუდენტმა
const status = score >= 51 ? "passed" : "not passed";

// მოკლე შეტყობინება შეფასების მიხედვით
switch (grade) {
  case "A":
    console.log("Excellent!");
    break;

  case "B":
    console.log("Very good!");
    break;

  case "C":
    console.log("Good!");
    break;

  case "D":
    console.log("Needs improvement.");
    break;

  case "F":
    console.log("Failed!");
    break;

  default:
    console.log("Unknown grade");
}

// საბოლოო შედეგების დაბეჭდვა
console.log("Grade:", grade);
console.log("Status:", status);

