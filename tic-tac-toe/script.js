let boxes = document.querySelectorAll(".box");
let resetB = document.querySelector("#reset");
let newGame = document.querySelector("#new-game");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;
let winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

let resetGame = () => {
    turnO = true;
    count = 0;
    enableB();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turnO) {
            box.innerText = "O"; 
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if(count === 9 && !isWinner){
            gameDraw();
        }
        //checkWinner();
    });
});

let gameDraw = () => {
    msg.innerText = `Game was a draw`;
    msgContainer.classList.remove("hide");
    disableB();
};

let disableB = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

let enableB = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

let showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableB();
};

let checkWinner = () => {
    for(let pattern of winPattern) {
        let pos1V = boxes[pattern[0]].innerText;
        let pos2V = boxes[pattern[1]].innerText;
        let pos3V = boxes[pattern[2]].innerText;

        if(pos1V != "" && pos2V != "" && pos2V != ""){
            if(pos1V === pos2V && pos2V === pos3V){
                console.log("winner", pos1V);
                showWinner(pos1V);
                return true;
            }
        }
    }
};
newGame.addEventListener("click", resetGame);
resetB.addEventListener("click", resetGame);
