// PSUEDOCODE

// Create a function named getComputerChoice.

//     Generate a random number between 0 and 1.

//     IF the random number is less than 1/3
//         Return "ROCK"

//     ELSE IF the random number is less than 2/3
//         Return "PAPER"

//     ELSE
//         Return "SCISSORS"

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

    return computerChoice.toLocaleLowerCase();
}

// Create a function named getHumanChoice.

//     Ask the user for their choice.
//     Convert the user's input to lowercase.
//     Return the user's choice.

function getHumanChoice() {
    let humanChoice = prompt('Rock, Paper or Scissors?').toLocaleLowerCase();
    return humanChoice;
}

// Create two global variables.

//     humanScore = 0
//     computerScore = 0

let humanScore = 0;
let computerScore = 0;

// Create a function named playRound with two parameters.

//     humanChoice
//     computerChoice

//     IF humanChoice is equal to computerChoice
//         Display "It's a tie."

//     ELSE IF humanChoice beats computerChoice
//         Increase humanScore by 1.
//         Display "You win this round."

//     ELSE
//         Increase computerScore by 1.
//         Display "Computer wins this round."

//     Display the current scores.

function playRound(humanChoice, computerChoice) {
    let roundScoreDisplay;
    if (humanChoice === computerChoice) {
        roundScoreDisplay = "It's a tie.";
    } else if (humanChoice === 'paper' && computerChoice === 'rock') {
        humanScore++;
        roundScoreDisplay = 'You win this round.';
    } else if (humanChoice === 'rock' && computerChoice === 'scissors') {
        humanScore++;
        roundScoreDisplay = 'You win this round.';
    } else if (humanChoice === 'scissors' && computerChoice === 'paper') {
        humanScore++;
        roundScoreDisplay = 'You win this round.';
    } else {
        computerScore++;
        roundScoreDisplay = 'Computer wins this round.';
    }

    return `Scores: You : ${humanScore} | Computer : ${computerScore}. ${roundScoreDisplay}`;
}
console.log(playRound(getHumanChoice(), getComputerChoice()));

// Create a function named playGame.

//     Repeat 5 times

//         Get the human's choice.
//         Get the computer's choice.
//         Call playRound using both choices.

//     IF humanScore is greater than computerScore
//         Display "You win the game!"

//     ELSE IF computerScore is greater than humanScore
//         Display "Computer wins the game!"

//     ELSE
//         Display "The game ends in a tie."
