/* if the left side is truthy, it will use the left, but if the left side is falsy like in this case it's null it will use the default.*/
let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

let isAutoPlaying = false;
let intervalId;
const autoPlayButton = document.querySelector(".auto-play-button");

function autoPlay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1500);
    isAutoPlaying = true;
    autoPlayButton.innerHTML = "Stop Playing";
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
    autoPlayButton.innerHTML = "Auto Play";
  }
}

document.querySelector(".js-rock-button").addEventListener("click", () => {
  playGame("Rock");
});

document.querySelector(".js-paper-button").addEventListener("click", () => {
  playGame("Paper");
});

document.querySelector(".js-scissors-button").addEventListener("click", () => {
  playGame("Scissors");
});

document
  .querySelector(".yes-confirmation-button")
  .addEventListener("click", () => {
    confirmReset();
  });

document
  .querySelector(".no-confirmation-button")
  .addEventListener("click", () => {
    declineReset();
  });

const sound = document.querySelector(".click-sound");
const soundFxToggle = document.getElementById("soundFx");

const resetButton = document.querySelector(".js-reset-button");
resetButton.addEventListener("click", () => {
  if (resetButton) {
    popup.classList.add("open-popup");
  }
  //imp
  /* ((score.wins = 0), (score.losses = 0), (score.ties = 0));
  console.log("The scoreboard has reset");
  updateScoreElement();
  localStorage.removeItem("score");*/
});

document.querySelector(".js-autoPlay-button").addEventListener("click", () => {
  autoPlay();
});

document.body.addEventListener("keydown", (event) => {
  if (event.key === "r") {
    playGame("Rock");
  } else if (event.key === "p") {
    playGame("Paper");
  } else if (event.key === "s") {
    playGame("Scissors");
  } else if (event.key === "a") {
    autoPlay();
  } else if (event.key === "Backspace") {
    ((score.wins = 0), (score.losses = 0), (score.ties = 0));
    console.log("The scoreboard has reset");
    updateScoreElement();
    localStorage.removeItem("score");
  }
});

const popup = document.querySelector(".js-popup");
function confirmReset() {
  ((score.wins = 0), (score.losses = 0), (score.ties = 0));

  updateScoreElement();
  localStorage.removeItem("score");
  popup.classList.remove("open-popup");
}
function declineReset() {
  popup.classList.remove("open-popup");
}

function playGame(playerMove) {
  if (soundFxToggle.checked) {
    sound.currentTime = 0;
    sound.play();
  }
  const computerMove = pickComputerMove();
  let result = "";

  if (playerMove === "Scissors") {
    if (computerMove === "Rock") {
      result = "You Lose.";
    } else if (computerMove === "Paper") {
      result = "You Win.";
    } else if (computerMove === "Scissors") {
      result = "Tie.";
    }
  } else if (playerMove === "Paper") {
    if (computerMove === "Rock") {
      result = "You Win.";
    } else if (computerMove === "Paper") {
      result = "Tie.";
    } else if (computerMove === "Scissors") {
      result = "You Lose.";
    }
  } else if (playerMove === "Rock") {
    if (computerMove === "Rock") {
      result = "Tie.";
    } else if (computerMove === "Paper") {
      result = "You Lose.";
    } else if (computerMove === "Scissors") {
      result = "You Win.";
    }
  }

  if (result === "You Win.") {
    score.wins++;
  } else if (result === "You Lose.") {
    score.losses++;
  } else if (result === "Tie.") {
    score.ties++;
  }

  /*when dealing with localStorage, remember you usually store objects as strings*/
  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = ` ${result}`;

  document.querySelector(".js-moves").innerHTML =
    ` you <img class="move-icon" src="assets/images/${playerMove}.png">
            <img class="move-icon" src="assets/images/${computerMove}.png"> computer`;
}

function updateScoreElement() {
  /*this will make the score update on the page*/
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins} , Losses: ${score.losses} , Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = `Rock`;
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "Paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "Scissors";
  }

  return computerMove;
}
