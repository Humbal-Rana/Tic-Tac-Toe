let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newbtn = document.querySelector("#newbtn");
let msgbox = document.querySelector(".msg-box");
let msg = document.querySelector("#msg");

let turn0 = true;
// Variable to count the number of filled boxes
let count = 0;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
];

// This is the primary function to reset the game state
const resetGame = () => {
    turn0 = true;
    count = 0;
    enableBoxes(); // This function will now also handle clearing styles
    msgbox.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.classList.add("o-style");
            box.innerText = "O";
            turn0 = false;
        } else {
            box.classList.add("x-style");
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            showDraw();
        }
    });
});

// Modified this function to also clear styles
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        // Remove both styling classes from every box
        box.classList.remove("x-style", "o-style");
    }
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is Player ${winner}`;
    msgbox.classList.remove("hide");
    disableBoxes();
};

const showDraw = () => {
    msg.innerText = `The Match is a Draw`;
    msgbox.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return true;
            }
        }
    }
    return false;
};

newbtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);

enableBoxes();