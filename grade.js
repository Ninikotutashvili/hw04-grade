
// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

//ქულის მიხედვით შეფასების განსაზღვრა
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else {
  grade = "F";
}

// ვამოწმებთ, ჩააბარა თუ არა სტუდენტმა
const status = score >= 51 ? "passed" : "not passed";

// შეფასების მიხედვით შეტყობინების დაბეჭდვა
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

console.table([
  { score: 0, expected: "F", result: "F - not passed" },
  { score: 50, expected: "F", result: "F - not passed" },
  { score: 51, expected: "F", result: "F - passed" },
  { score: 91, expected: "A", result: "A - passed" },
  { score: 100, expected: "A", result: "A - passed" }
]);
