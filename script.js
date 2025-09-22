// === Select DOM elements ===
const buttons = document.querySelectorAll("button[data-choice]");
const resultText = document.getElementById("result");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const resetBtn = document.getElementById("reset-btn");

// === Score variables ===
let playerScore = 0;
let computerScore = 0;

// === Function to randomly select computer's choice ===
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// === Function to determine the result of the round ===
function getResult(player, computer) {
  if (player === computer) return "It's a draw!";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "You win!";
  } else {
    return "You lose!";
  }
}

// === Update score based on result ===
function updateScore(result) {
  if (result === "You win!") {
    playerScore++;
  } else if (result === "You lose!") {
    computerScore++;
  }
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
}

// === Event listeners for player choices ===
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    updateScore(result);
    resultText.textContent = `You chose ${playerChoice}, computer chose ${computerChoice}. ${result}`;
  });
});

// === Reset button functionality ===
resetBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  resultText.textContent = "Make your move!";
});
