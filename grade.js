// grade.js - შეფასების გამოთვლა 0-დან 100-მდე ქულისთვის

function evaluateScore(score) {
  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  const status = score >= 51 ? "passed" : "not passed";

  let message;
  switch (grade) {
    case "A":
      message = "შესანიშნავია";
      break;
    case "B":
      message = "ძალიან კარგია";
      break;
    case "C":
      message = "კარგია";
      break;
    case "D":
      message = "დამაკმაყოფილებელია";
      break;
    case "E":
      message = "ზღვარზე ხარ";
      break;
    default:
      message = "ვერ ჩააბარე";
      break;
  }

  console.log(`Score: ${score} | Grade: ${grade} | Status: ${status} | ${message}`);
}

const testScores = [0, 50, 51, 91, 100];
for (const score of testScores) {
  evaluateScore(score);
}