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

function resetGame(){
    p = 0;
    c = 0;
    resultMessage.textContent = "Make your move!";
    cScore.textContent = c;
    pScore.textContent = p;
}

function Winner(me,you){
    if(me===you){
        return "draw";
    }
    else if(me==="rock" && you ==="scissors" || 
        me==="paper" && you ==="rock" || 
        me==="scissors" && you ==="paper"){
        p++;
        pScore.textContent=p;
        if(p===5){
            return "You Win !!!, Reset to play again";
        }
        else{
            return "player";
        }
    }
    else{
        c++;
        cScore.textContent=c;
        if(c===5){
            return "You Lose !!!, Reset to play again";
        }
        else{
            return "computer";
        }
    }
}

function playGame(playerMove){
    if(p<5&&c<5){
        const computerMove = ComputerMove();
        const winner = Winner(playerMove,computerMove);
        console.log(winner);
        resultMessage.textContent= winner;
    }
}

resetB.addEventListener("click", function(){
    resetGame();
})

rockButton.addEventListener("click", function(){
    playGame("rock");
});

paperButton.addEventListener("click", function(){
    playGame("paper");
});

scissorsButton.addEventListener("click", function(){
    playGame("scissors");
});