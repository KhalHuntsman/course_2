// Import the readline module to handle CLI input and output
const readline = require("readline");

// Set up the CLI interface for input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// === Game statistics object ===
// Tracks wins, losses, and ties for the player
let stats = { 
    wins: 0, 
    losses: 0, 
    ties: 0 
};

// === Function: getComputerChoice ===
// Randomly returns "rock", "paper", or "scissors" for the computer
function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    return options[Math.floor(Math.random() * options.length)];
}

// === Function: playRound ===
// Plays one round of Rock-Paper-Scissors given the player's choice
// Updates stats and prints round results
function playRound(playerChoice) {
    const computerChoice = getComputerChoice(); // generate computer's choice
    console.log(`Computer chooses: ${computerChoice}`); // show computer's choice

    // Compare choices to determine round outcome
    if (playerChoice === computerChoice) {
        stats.ties++;
        console.log("It's a tie!");
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        stats.wins++;
        console.log("You win this round!");
    } else {
        stats.losses++;
        console.log("You lose this round!");
    }
}

// === Function: resetStats ===
// Resets all game statistics to zero
function resetStats() {
    stats.wins = 0;
    stats.losses = 0;
    stats.ties = 0;
    console.log("Statistics have been reset!\n");
}

// === Function: showStats ===
// Displays the current game statistics to the player
function showStats() {
    console.log("\n=== Game Statistics ===");
    console.log(`Wins: ${stats.wins}`);
    console.log(`Losses: ${stats.losses}`);
    console.log(`Ties: ${stats.ties}`);
    console.log("======================\n");
}

// === Function: mainMenu ===
// Displays the main menu options and handles user selection
function mainMenu() {
    console.log("=== ROCK, PAPER, SCISSORS ===");
    console.log("1. Start a New Game");
    console.log("2. View Game Statistics");
    console.log("3. Reset Statistics");
    console.log("4. Quit");

    rl.question("Choose an option (1-4): ", (answer) => {
        const choice = answer.trim(); // remove extra whitespace

        // Handle menu selection using if-else statements
        if (choice === "1") startGame();
        else if (choice === "2") { showStats(); mainMenu(); }
        else if (choice === "3") { resetStats(); mainMenu(); }
        else if (choice === "4") { 
            console.log("Thanks for playing! Goodbye."); 
            rl.close(); 
        }
        else { 
            console.log("Invalid option, please try again.\n"); 
            mainMenu(); 
        }
    });
}

// === Function: startGame ===
// Handles the interactive game loop for Rock-Paper-Scissors rounds
function startGame() {
    rl.question("Choose rock, paper, or scissors (or type 'menu' to return): ", (playerInput) => {
        const choice = playerInput.toLowerCase().trim(); // normalize input

        if (choice === "menu") { // return to main menu if requested
            mainMenu();
            return;
        }

        // Validate player input
        if (!["rock", "paper", "scissors"].includes(choice)) {
            console.log("Invalid choice. Please try again.\n");
            startGame();
            return;
        }

        // Play one round and display updated stats
        playRound(choice);
        console.log(`Current Stats => Wins: ${stats.wins}, Losses: ${stats.losses}, Ties: ${stats.ties}\n`);

        // Continue the game loop
        startGame();
    });
}

// === Start the application ===
// Show the main menu when the program starts
mainMenu();