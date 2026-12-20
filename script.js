const rockButton = document.getElementById("rock");
const paperButton = document.getElementById("paper");
const scissorsButton = document.getElementById("scissors");
const resultMessage = document.getElementById("result-message");
const pScore = document.getElementById("player-score");
const cScore = document.getElementById("computer-score");
let p = 0,c=0;
const resetB = document.getElementById("reset-button");
const resultD = document.getElementById("result-description");

function ComputerMove(){
    const choices = ["Rock", "Paper", "Scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomIndex];
    resultD.textContent = "Computer's Move: "+computerChoice;
    return computerChoice;
}

function resetGame(){
    p = 0;
    c = 0;
    resultMessage.textContent = "Make your move!";
    cScore.textContent = c;
    pScore.textContent = p;
    resultD.textContent = "First to 5 points wins.";
}

function Winner(me,you){
    if(me===you){
        return "Draw";
    }
    else if(me==="Rock" && you ==="Scissors" || 
        me==="Paper" && you ==="Rock" || 
        me==="Scissors" && you ==="Paper"){
        p++;
        pScore.textContent=p;
        if(p===5){
            return "You Win !!!, Reset to play again";
        }
        else{
            return "Player";
        }
    }
    else{
        c++;
        cScore.textContent=c;
        if(c===5){
            return "You Lose !!!, Reset to play again";
        }
        else{
            return "Computer";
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
    playGame("Rock");
});

paperButton.addEventListener("click", function(){
    playGame("Paper");
});

scissorsButton.addEventListener("click", function(){
    playGame("Scissors");
});