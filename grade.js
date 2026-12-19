// grade.js - grade for a score from 0 to 100

const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61){
    grade = "D";
} else if (score >= 51){
    grade = "E";
} else {
    grade = "F";
}

// ternary: ჩააბარა თუ არა (გამსვლელი ქულა 51)
const result = score >= 51 ? "passed" : "not passed";


// switch 
let message;
 switch (grade) {
    case "A":
   message = "Excellent work!";
    break;
  case "B":
    message = "Very good!";
    break;
  case "C":
    message = "Good job";
    break;
  case "D":
    message = "Well done";
    break;
  case "E":
    message = "Good";
    break;
   case "F":
    message = "Try again";
    break;
  default:
    message = " Unknown grade.";
}


// 6: პირობის გაშვება
console.log("Score: " + score);
console.log("Grade: " + grade);
console.log("Result: " + result);
console.log(message);



// ცხრილი
console.log("| Score | Grade | Result | Message |");
console.log("|-------|-------|--------|---------|");
console.log(`| ${score} | ${grade} | ${result} | ${message} |`);
