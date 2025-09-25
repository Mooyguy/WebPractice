function play(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById("userChoice").innerText = "Your choice: " + userChoice;
  document.getElementById("computerChoice").innerText = "Computer's choice: " + computerChoice;

  let winner = "";

  if (userChoice === computerChoice) {
    winner = "It's a Tie!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    winner = "You Win! 🎉";
  } else {
    winner = "Computer Wins! 💻";
  }

  document.getElementById("winner").innerText = winner;
}

function resetGame() {
  document.getElementById("userChoice").innerText = "Your choice:";
  document.getElementById("computerChoice").innerText = "Computer's choice:";
  document.getElementById("winner").innerText = "";
}
