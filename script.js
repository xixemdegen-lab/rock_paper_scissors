const playerScore = document.querySelector('.player-score');
const finalScoreRemark = document.querySelector('.final-score-remark');
const computerScore = document.querySelector('.computer-score');
const roundCount = document.querySelector('.round-count');
const roundDetail = document.querySelector('.round-detail');
const choiceButtons = document.querySelector('.buttons-container');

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

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let finalScore;
    playRound(playerChoice, getComputerChoice());
    function playRound(playerChoice, computerChoice) {
        let roundScoreDisplay;
        if (playerChoice === computerChoice) {
            roundScoreDisplay = "It's a tie.";
        } else if (
            (playerChoice === 'paper' && computerChoice === 'rock') ||
            (playerChoice === 'rock' && computerChoice === 'scissors') ||
            (playerChoice === 'scissors' && computerChoice === 'paper')
        ) {
            humanScore++;
            roundScoreDisplay = 'You win this round.';
        } else {
            computerScore++;
            roundScoreDisplay = 'Computer wins this round.';
        }
        // alert(`
        //         Hands:                                      Scores:
        //               You : ${playerChoice}                         You : ${humanScore}
        //               Computer: ${computerChoice}                  Computer : ${computerScore}
        //                                         Round Winner:
        //                                     ${roundScoreDisplay}`);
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

//playGame();
