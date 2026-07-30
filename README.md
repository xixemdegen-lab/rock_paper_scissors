# rock_paper_scissors

PSUEDOCODE

<!--

Create a function and give it the name getComputerChoice.
  The function should generate 3 random numbers or sets of numbers.
     IF getComputerChoice is within the range of the first number or sets of numbers, return "ROCK".
     ELSE IF getComputerChoice is within the range of the second number or sets of numbers, return "PAPPER".
     ELSE if getComputerChoice is within the range of the third number or sets of numbers, returnn "SCISSORS".

Create a function and give it the name getHumanChoice.
  The function should get a choice from the user.

Create two variables in the Global Scope, give them an initial value of 0.
   humanScore.
   computerScore.

Create a new function and give it the name playRound.
  playRound should have two parameters:
    * humanChoice.
    *computerChoice.
  These parameters should take the humanChoice and computerChoice as arguments.
  Make the humanChoice parameter case-insesitive.
  At the end of each round, the playRound function should display a string value representing the winner and the looser of the round.
  Increment the humanScore or computerScore by 1 based on the winner of the round.

Create a new function and give it a name playGame.
  Nest the playRound function and the two score variables inside the playGame function.
  The playGame function should be able to call the playRound function 5 times.
  The playGame function should keep track of the scores after each round anad announce the winner of the game after the 5th round.

-->

# rock_paper_scissors

PSUEDOCODE

<!--

Create a function named getComputerChoice.

    Generate a random number between 0 and 1.

    IF the random number is less than 1/3
        Return "ROCK"

    ELSE IF the random number is less than 2/3
        Return "PAPER"

    ELSE
        Return "SCISSORS"


Create a function named getHumanChoice.

    Ask the user for their choice.
    Convert the user's input to lowercase.
    Return the user's choice.


Create two global variables.

    humanScore = 0
    computerScore = 0


Create a function named playRound with two parameters.

    humanChoice
    computerChoice

    IF humanChoice is equal to computerChoice
        Display "It's a tie."

    ELSE IF humanChoice beats computerChoice
        Increase humanScore by 1.
        Display "You win this round."

    ELSE
        Increase computerScore by 1.
        Display "Computer wins this round."

    Display the current scores.


Create a function named playGame.

    Repeat 5 times

        Get the human's choice.
        Get the computer's choice.
        Call playRound using both choices.

    IF humanScore is greater than computerScore
        Display "You win the game!"

    ELSE IF computerScore is greater than humanScore
        Display "Computer wins the game!"

    ELSE
        Display "The game ends in a tie."
-->
