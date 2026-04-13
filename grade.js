const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getLetterGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function compareGrades(currentAvg, finalAvg) {
  if (finalAvg > currentAvg) {
    return "improved";
  } else if (finalAvg < currentAvg) {
    return "declined";
  } else {
    return "stayed the same";
  }
}

rl.question("Enter your current average: ", function(currentInput) {
  let currentAvg = Number(currentInput);

  if (isNaN(currentAvg) || currentAvg < 0 || currentAvg > 100) {
    console.log("Invalid current average. Please enter a number between 0 and 100.");
    rl.close();
    return;
  }

  rl.question("Enter hypothetical final exam scores separated by commas: ", function(scoresInput) {
    let scoresArray = scoresInput.split(",");
    let validScores = [];

    for (let i = 0; i < scoresArray.length; i++) {
      let score = Number(scoresArray[i].trim());

      if (isNaN(score) || score < 0 || score > 100) {
        console.log("Invalid score found: " + scoresArray[i].trim() + ". All scores must be between 0 and 100.");
        rl.close();
        return;
      }

      validScores.push(score);
    }

    console.log("\nGrade Forecast Results:");
    console.log("------------------------");

    for (let i = 0; i < validScores.length; i++) {
      let finalScore = validScores[i];
      let finalCourseAverage = (currentAvg * 0.75) + (finalScore * 0.25);
      let letterGrade = getLetterGrade(finalCourseAverage);
      let status = compareGrades(currentAvg, finalCourseAverage);

      console.log("Final Exam Score: " + finalScore);
      console.log("Final Course Average: " + finalCourseAverage.toFixed(2));
      console.log("Letter Grade: " + letterGrade);
      console.log("Result: Your grade " + status + ".");
      console.log("------------------------");
    }

    rl.close();
  });
});