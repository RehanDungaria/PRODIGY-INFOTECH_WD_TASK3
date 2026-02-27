let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let mode = "player";

const winningConditions = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function setMode(selectedMode) {
    mode = selectedMode;
    restartGame();
}

function handleClick(index) {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    document.getElementsByClassName("cell")[index].innerText = currentPlayer;

    checkResult();

    if (mode === "ai" && currentPlayer === "O" && gameActive) {
        aiMove();
    }
}

function checkResult() {
    for (let condition of winningConditions) {
        let [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            document.getElementById("status").innerText = `Player ${board[a]} Wins!`;
            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {
        document.getElementById("status").innerText = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").innerText = `Player ${currentPlayer}'s Turn`;
}

function aiMove() {
    let emptyCells = board.map((val, index) => val === "" ? index : null)
                          .filter(val => val !== null);

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

    setTimeout(() => {
        board[randomIndex] = "O";
        document.getElementsByClassName("cell")[randomIndex].innerText = "O";
        checkResult();
    }, 500);
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    document.getElementById("status").innerText = "Player X's Turn";
    Array.from(document.getElementsByClassName("cell")).forEach(cell => cell.innerText = "");
}
