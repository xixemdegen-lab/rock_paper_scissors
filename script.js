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

function getHumanChoice() {
    let humanChoice = prompt('Rock, Paper or Scissors?').toLocaleLowerCase();
    return humanChoice;
}

let finalScore;

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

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
        alert(`
            Hands:                                      Scores: 
                  You : ${humanChoice}                         You : ${humanScore} 
                  Computer: ${computerChoice}                  Computer : ${computerScore}
                  
                                            Round Winner:
                                        ${roundScoreDisplay}`);

        return `
            Hands:                                      Scores: 
                  You : ${humanChoice}                         You : ${humanScore} 
                  Computer: ${computerChoice}                  Computer : ${computerScore}
                  
                                            Round Winner:
                                        ${roundScoreDisplay}`;
    }

    for (let i = 1; i <= 5; i++) {
        // console.log(playRound(getHumanChoice(), getComputerChoice()));
        playRound(getHumanChoice(), getComputerChoice());
    }

    if (humanScore > computerScore) {
        finalScore = `Congratulations you won the Game!
                      Final Score: You: ${humanScore} | Computer: ${computerScore}`;
    } else if (humanScore < computerScore) {
        finalScore = `Computer wins the game.
                      Final Score: You: ${humanScore} | Computer: ${computerScore}`;
    } else {
        finalScore = `The game ends in a tie.
                      Final Score: You: ${humanScore} | Computer: ${computerScore}`;
    }
    alert(finalScore);
    console.log(finalScore);
    return finalScore;
}

playGame();
