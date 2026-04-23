let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");

let genCompChoice = () => {
    let options = ["rock", "paper", "scissor"];
    let randIdx = Math.floor(Math.random() * 3);  //generate random number
    return options[randIdx];
    //rock, paper, scissor
}

let drawGame = () => {
    msg.innerText = "Game Draw play again";
     msg.style.backgroundColor ="#081b31";
}

let showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`; 
        msg.style.backgroundColor ="red";
    }
}

let playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    //Generate computer choice
    let compChoice = genCompChoice();
    console.log("comp choice = ", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock") {
            //scissors or paper
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // rock or scissor
            userWin = compChoice === "scissor" ? false : true;
        }
        else{
            //rock or paper
            userWin = compChoice === "rock" ? false : true;
        } 
        showWinner(userWin);
    }
};

choices.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        //console.log("choice was clicked", userChoice);
        playGame(userChoice);
    });
});