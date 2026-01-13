let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".resetBtn");
let newBtn = document.querySelector(".newBtn");
let msg = document.querySelector(".msg");
let msg_container = document.querySelector(".msg_container");

let modeBtns = document.querySelectorAll(".modeBtn");
let diffBtns = document.querySelectorAll(".diffBtn");
let diffBox = document.querySelector(".difficulty");

let turnO = true;
let gameOver = false;
let gameMode = null;
let difficulty = "easy";

let winPattern = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

const disablebtn = () => boxes.forEach(b => b.disabled = true);
const enablebtn = () => boxes.forEach(b => { b.disabled = false; b.innerText = ""; });

const resetgame = () => {
    turnO = true;
    gameOver = false;
    enablebtn();
    msg_container.classList.add("hide");
};

modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        gameMode = btn.dataset.mode;
        resetgame();
        diffBox.classList.toggle("hide", gameMode !== "ai");
    });
});

diffBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        difficulty = btn.dataset.level;
        resetgame();
        diffBox.classList.add("hide"); 
    });
});


boxes.forEach(box => {
    box.addEventListener("click", () => {
        if (box.innerText || gameOver) return;

        box.innerText = turnO ? "O" : "X";
        box.disabled = true;

        if (checkWinner()) return;

        if (checkDraw()) return;

        turnO = !turnO;

        if (gameMode === "ai" && !turnO) {
            setTimeout(aiMove, 400);
        }
    });
});

const aiMove = () => {
    let empty = [...boxes].filter(b => b.innerText === "");
    if (!empty.length || gameOver) return;

    let box;
    if (difficulty === "easy") {
        box = empty[Math.floor(Math.random() * empty.length)];
    } 
    else {
        box = empty.find(b => isWinningMove(b, "X")) ||
              empty.find(b => isWinningMove(b, "O")) ||
              empty[Math.floor(Math.random() * empty.length)];
    }

    box.innerText = "X";
    box.disabled = true;

    if (checkWinner()) return;
    if (checkDraw()) return;

    turnO = true;
};

const isWinningMove = (box, player) => {
    box.innerText = player;
    let win = checkWinner(true);
    box.innerText = "";
    return win;
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disablebtn();
    gameOver = true;
};

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msg_container.classList.remove("hide");
    gameOver = true;
};

const checkWinner = (test = false) => {
    for (let p of winPattern) {
        let a = boxes[p[0]].innerText;
        let b = boxes[p[1]].innerText;
        let c = boxes[p[2]].innerText;
        if (a && a === b && b === c) {
            if (!test) showWinner(a);
            return true;
        }
    }
    return false;
};

const checkDraw = () => {
    if ([...boxes].every(b => b.innerText !== "") && !checkWinner(true)) {
        showDraw();
        disablebtn();
        return true;
    }
    return false;
};

resetBtn.addEventListener("click", resetgame);
newBtn.addEventListener("click", resetgame);
