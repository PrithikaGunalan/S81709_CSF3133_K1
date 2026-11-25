// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the game after validating player name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Started at: " + new Date();
}

// Randomly selects rock, paper, or scissors for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Plays one round, updates images, result text/colour, score, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update player and computer images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcome = "";
  const resultEl = document.getElementById("result");

  // Determine winner using if...else
  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    resultEl.innerHTML = "It's a Draw! Both chose " + playerChoice + ".";
    resultEl.style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    resultEl.innerHTML = "You Win! " + playerChoice + " beats " + computerChoice + ".";
    resultEl.style.color = "green";
  } else {
    outcome = "Lose";
    losses++;
    resultEl.innerHTML = "You Lose! " + computerChoice + " beats " + playerChoice + ".";
    resultEl.style.color = "red";
  }

  // Update scoreboard counts
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store result and append row to history table
  results.push(outcome);
  document.getElementById("historyBody").innerHTML +=
    "<tr>" +
      "<td>" + roundCount + "</td>" +
      "<td>" + playerChoice + "</td>" +
      "<td>" + computerChoice + "</td>" +
      "<td>" + outcome + "</td>" +
    "</tr>";
}

// Loops through results array to calculate and display total rounds and win percentage
function showSummary() {
  const totalRounds = results.length;
  if (totalRounds === 0) {
    document.getElementById("summaryText").innerHTML = "You played 0 rounds and won 0%.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const winPercentage = Math.round((winCount / totalRounds) * 100);
  document.getElementById("summaryText").innerHTML =
    "You played " + totalRounds + " rounds and won " + winPercentage + "%.";
}

// Resets scores, results array, history table, and messages back to initial state
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summaryText").innerHTML = "";
}