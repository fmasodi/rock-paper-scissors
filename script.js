
console.log("Hello World");

// Step 2: Get computer choice
function getComputerChoice() {
    const randomNumber = Math.random();

    if (randomNumber < 1 / 3) {
        return "rock";
    } else if (randomNumber < 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Step 3: Get human choice
function getHumanChoice() {
    const choice = prompt("Choose rock, paper, or scissors:");
    return choice;
}

// Step 6: Play the entire game
function playGame() {

    // Step 4: Declare scores
    let humanScore = 0;
    let computerScore = 0;

    // Step 5: Play one round
    function playRound(humanChoice, computerChoice) {

        // Make human choice case-insensitive
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        }
        else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(
                `You win! ${humanChoice} beats ${computerChoice}`
            );
        }
        else {
            computerScore++;
            console.log(
                `You lose! ${computerChoice} beats ${humanChoice}`
            );
        }

        console.log("Your score: " + humanScore);
        console.log("Computer score: " + computerScore);
    }

    // Play 5 rounds
    for (let round = 1; round <= 5; round++) {

        console.log("Round " + round);

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    // Announce final winner
    console.log("GAME OVER!");
    console.log("Final score:");
    console.log("Your score: " + humanScore);
    console.log("Computer score: " + computerScore);

    if (humanScore > computerScore) {
        console.log("Congratulations! You won the game!");
    }
    else if (computerScore > humanScore) {
        console.log("The computer won the game!");
    }
    else {
        console.log("The game ended in a tie!");
    }
}

// Start the game
playGame();
