let humanScore = 0, computerScore = 0;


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
    return userChoice.toLowerCase();
}

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        return console.log(`Tie! Try Again`);
    }
    else if (humanChoice === 'rock' && computerChoice === 'scissors' ){
        humanScore++;
        return console.log(`Winner! rock beats scissors!`);
    }
    else if (humanChoice === 'scissors' && computerChoice === 'paper' ){
        humanScore++;
        return console.log(`Winner! scissors beats paper!`);
    }
    else if (humanChoice === 'paper' && computerChoice === 'rock' ){
        humanScore++;
        return console.log(`Winner! paper beats rock!`);
    }
    else if (humanChoice === 'rock' && computerChoice === 'paper' ){
        computerScore++;
        return console.log(`You lost! paper beats rock!`);
    }
    else if (humanChoice === 'paper' && computerChoice === 'scissors' ){
        computerScore++;
        return console.log(`You lost! scissors beats paper!`);
    }
    else if (humanChoice === 'scissors' && computerChoice === 'rock' ){
        computerScore++;
        return console.log(`You lost! rock beats scissors!`);
    }
    else {
        return console.log("hmm lets try again! that did not work");
    }

}

let humanSelection = getHumanChoice();
let computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
console.log(computerSelection);
console.log(humanSelection);
console.log(humanScore, computerScore);