let humanScore = 0, computerScore = 0, round = 5;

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
    let userChoice = window.prompt(`5 Round Game. Type one choice between rock, paper or scissors. Rounds left: ${round}`);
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

function playGame(){

    for (let i = 0; i < 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    round--;
    console.log("You Chose: " + humanSelection);
    console.log("Computer Chose: " + computerSelection);
    console.log("Your points: " + humanScore + " and Computers points: " + computerScore);
    console.log(" ");
    }

    if (humanScore > computerScore){
        console.log(`YOU ARE THE WINNER! Your score: ${humanScore} beats computers score: ${computerScore}`);
        console.log(" ");
    }
    else if(humanScore === computerScore){
        console.log(`You tied my friend. Your score: ${humanScore} matches computers score: ${computerScore}. Even Stevens!`);
        console.log(" ");
    }
    else {
        console.log(`You lost my friend. Your score: ${humanScore} loses against computers score: ${computerScore}. Better luck next time!`);
        console.log(" ");
    }
    round = 5;
}

playGame();
