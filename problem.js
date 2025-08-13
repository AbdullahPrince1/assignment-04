function totalFine(fare) {
  let fineAmount = 0;
  const serviceCharge = 30;
  if (typeof fare !== "number") {
    return "Invalid";
  }
  if (fare <= 0) {
    return "Invalid";
  } else {
    fineAmount = fare + (fare * 0.2 + serviceCharge);
    return fineAmount;
  }
}

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  const outputStr = str.replaceAll(" ", "").toUpperCase().trim();
  return outputStr;
}

function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || player1 === null) {
    return "Invalid";
  }
  if (typeof player2 !== "object" || player2 === null) {
    return "Invalid";
  }
  let team1TotalPenalty = player1.foul + player1.cardY + player1.cardR;
  let team2TotalPenalty = player2.foul + player2.cardY + player2.cardR;
  if (team1TotalPenalty < team2TotalPenalty) {
    return player1.name;
  }
  if (team1TotalPenalty > team2TotalPenalty) {
    return player2.name;
  } else {
    return "Tie";
  }
}

function isSame(arr1, arr2) {
  if (Array.isArray(arr1) === false || Array.isArray(arr2) === false) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let x = 0; x <= arr1.length; x++) {
    if (arr1[x] !== arr2[x]) {
      return false;
    }
  }
  return true;
}

function resultReport(marks) {
  let countPassed = 0;
  let countFailed = 0;
  let finalScore = 0;
  let result = { finalScore: 0, pass: 0, fail: 0 };

  if (Array.isArray(marks) === false) {
    return "Invalid";
  }
  for (let mark of marks) {
    finalScore += mark;
    if (mark > 40) {
      countPassed++;
    } else {
      countFailed++;
    }
  }
  result.finalScore = Math.round(finalScore / marks.length);
  result.pass = countPassed;
  result.fail = countFailed;
  return result;
}