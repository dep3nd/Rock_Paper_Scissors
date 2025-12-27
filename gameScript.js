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

function getHumanChoice(){
    let userChoice = prompt("Type one choice between rock, paper or scissors please.");
    return userChoice;
}

console.log(getComputerChoice());
console.log(getHumanChoice());