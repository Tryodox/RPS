const rockButton = document.getElementById("rock");
const paperButton = document.getElementById("paper");
const scissorsButton = document.getElementById("scissors");
const resultMessage = document.getElementById("result-message");
const pScore = document.getElementById("player-score");
const cScore = document.getElementById("computer-score");
let p = 0,c=0;
const resetB = document.getElementById("reset-button");

function ComputerMove(){
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomIndex];
    console.log(computerChoice);
    return computerChoice;
}

function Winner(me){
    const you = ComputerMove();
    if(me==you){
        return "draw";
    }
    else if(me=="rock" && you =="scissors" || me=="paper" && you =="rock" || me=="scissors" && you =="paper"){
        p++;
        pScore.textContent=p;
        if(p==5){
            return "Player Wins !!!, Reset to play again";
        }
        else{
            return "player";
        }
    }
    else{
        c++;
        cScore.textContent=c;
        if(c==5){
            return "Computer Wins !!!, Reset to play again";
        }
        else{
            return "computer";
        }
    }
}
resetB.addEventListener("click", function(){
    p = 0;
    c = 0;
    resultMessage.textContent = "Make your move!";
    cScore.textContent = c;
    pScore.textContent = p;
})

rockButton.addEventListener("click", function(){
    const playerMove = "rock";
    console.log("Rock button clicked");
    if(p<5&&c<5){
        const winner = Winner(playerMove);
        console.log(winner);
        resultMessage.textContent= winner;
    }
});

paperButton.addEventListener("click", function(){
    const playerMove = "paper";
    console.log("Paper button clicked");
    if(p<5&&c<5){
        const winner = Winner(playerMove);
        console.log(winner);
        resultMessage.textContent= winner;
    }
    else{
        if(p==5){
            resultMessage.textContent="Player Wins !!!, Reset to play again"
        }
        else if(c==5){
            resultMessage.textContent="Computer Wins !!!, Reset to play again"
        }
    }
});

scissorsButton.addEventListener("click", function(){
    const playerMove = "scissors";
    console.log("scissors button clicked");
    if(p<5&&c<5){
        const winner = Winner(playerMove);
        console.log(winner);
        resultMessage.textContent= winner;
    }
    else{
        if(p==5){
            resultMessage.textContent="Player Wins !!!, Reset to play again"
        }
        else if(c==5){
            resultMessage.textContent="Computer Wins !!!, Reset to play again"
        }
    }
});