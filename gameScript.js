let userChoice = prompt("Welcome! Type one choice between rock, paper or scissors please.");

function getComputerChoice() {
    let randomN = Math.floor(Math.random() * 3);
    if (randomN === 0) {
        return "rock";
    }
    else if (randomN === 1) {
        return "paper";
    }
    else {
        return "scissors";
    }
    
}

console.log(getComputerChoice());
console.log(userChoice);