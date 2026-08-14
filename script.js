const playerScore = document.querySelector('.player-score');
const finalScoreRemark = document.querySelector('.final-score-remark');
const botScore = document.querySelector('.computer-score');
const roundCount = document.querySelector('.round-count');
const roundDetail = document.querySelector('.round-detail');
const choiceButtons = document.querySelector('.buttons-container');
const playerHand = document.querySelector('.player-hand');
const botHand = document.querySelector('.bot-hand');

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
const winningScore = 5;

playerScore.textContent = humanScore;
botScore.textContent = computerScore;
roundCount.textContent = roundsPlayed;

let buttonsLocked = false;

// COMPUTER CHOICE LOGIC

function getComputerChoice() {
    const randomNumber = Math.random();
    let computerChoice;

    if (randomNumber < 1 / 3) {
        computerChoice = 'ROCK';
    } else if (randomNumber < 2 / 3) {
        computerChoice = 'PAPER';
    } else {
        computerChoice = 'SCISSORS';
    }

    return computerChoice.toLowerCase();
}

// PLAYER CHOICE LOGIC

let playerChoice;
choiceButtons.addEventListener('click', (event) => {
    if (buttonsLocked) {
        return;
    }

    const btn = event.target;

    switch (btn.id) {
        case 'rock-btn':
            playerChoice = 'rock';
            break;
        case 'paper-btn':
            playerChoice = 'paper';
            break;
        case 'scissors-btn':
            playerChoice = 'scissors';
            break;
    }
    playGame();
});

// GAME PLAY LOGIC

function playGame() {
    playRound(playerChoice, getComputerChoice());
    function playRound(playerChoice, computerChoice) {
        let roundScoreDisplay;
        if (playerChoice === computerChoice) {
            roundsPlayed++;
            roundScoreDisplay = "It's a tie.";
        } else if (
            (playerChoice === 'paper' && computerChoice === 'rock') ||
            (playerChoice === 'rock' && computerChoice === 'scissors') ||
            (playerChoice === 'scissors' && computerChoice === 'paper')
        ) {
            humanScore++;
            roundsPlayed++;
            roundScoreDisplay = 'You win this round.';
        } else {
            computerScore++;
            roundsPlayed++;
            roundScoreDisplay = 'Computer wins this round.';
        }

        switch (playerChoice) {
            case 'rock':
                playerHand.textContent = '✊';
                break;
            case 'paper':
                playerHand.textContent = '🖐️';
                break;
            case 'scissors':
                playerHand.textContent = '✌️';
        }
        switch (computerChoice) {
            case 'rock':
                botHand.textContent = '✊';
                break;
            case 'paper':
                botHand.textContent = '🖐️';
                break;
            case 'scissors':
                botHand.textContent = '✌️';
        }

        playerScore.textContent = humanScore;
        botScore.textContent = computerScore;
        roundCount.textContent = roundsPlayed;
        roundDetail.textContent = roundScoreDisplay;
    }

    // RESTART GAME LOGIC

    if (humanScore === winningScore) {
        finalScoreRemark.textContent = 'Congratulations you Won the Game!';
        roundDetail.textContent = `Game Over at ${roundsPlayed}th Round`;
        buttonsLocked = true;

        const restartGame = document.createElement('button');
        restartGame.textContent = 'Restart Game';
        restartGame.classList.add('reset-btn');

        const resetBtnContainer = document.querySelector('.reset-btn-container');
        resetBtnContainer.appendChild(restartGame);

        restartGame.addEventListener('click', () => {
            resetGame();
            restartGame.remove();
        });
    }

    if (computerScore === winningScore) {
        finalScoreRemark.textContent = 'You lost the Game!';
        roundDetail.textContent = `Game Over at ${roundsPlayed}th Round`;
        buttonsLocked = true;

        const restartGame = document.createElement('button');
        restartGame.textContent = 'Restart Game';
        restartGame.classList.add('reset-btn');

        const resetBtnContainer = document.querySelector('.reset-btn-container');
        resetBtnContainer.appendChild(restartGame);

        restartGame.addEventListener('click', () => {
            resetGame();
            restartGame.remove();
        });
    }
}

// RESET GAME FUNCTION

function resetGame() {
    humanScore = 0;
    computerScore = 0;
    roundsPlayed = 0;

    playerScore.textContent = humanScore;
    botScore.textContent = computerScore;
    roundCount.textContent = roundsPlayed;
    playerHand.textContent = '';
    botHand.textContent = '';
    roundDetail.textContent = '';
    finalScoreRemark.textContent = '';

    buttonsLocked = false;
}
