const playerScore = document.querySelector('.player-score');
const finalScoreRemark = document.querySelector('.final-score-remark');
const botScore = document.querySelector('.computer-score');
const roundCount = document.querySelector('.round-count');
const roundDetail = document.querySelector('.round-detail');
const choiceButtons = document.querySelector('.buttons-container');
const playerHand = document.querySelector('.player-hand');
const botHand = document.querySelector('.bot-hand');

playerScore.textContent = 0;
botScore.textContent = 0;
roundCount.textContent = 0;
let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
let finalScore;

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
    let btn = event.target;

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
    return playerChoice.toLowerCase();
});

// GAME PLAY LOGIC

function playGame() {
    playerScore.textContent = '';
    botScore.textContent = '';
    roundCount.textContent = '';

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

        playerScore.textContent += humanScore;
        botScore.textContent += computerScore;
        roundCount.textContent += roundsPlayed;
        roundDetail.textContent = roundScoreDisplay;
    }
    // if (humanScore > computerScore) {
    //     finalScore = `Congratulations you won the Game!
    //                       Final Score: You: ${humanScore} | Computer: ${computerScore}`;
    // } else if (humanScore < computerScore) {
    //     finalScore = `Computer wins the game.
    //                       Final Score: You: ${humanScore} | Computer: ${computerScore}`;
    // } else {
    //     finalScore = `The game ends in a tie.
    //                       Final Score: You: ${humanScore} | Computer: ${computerScore}`;
    // }
    // alert(finalScore);
}
