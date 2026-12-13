
const simIA = "O";
const simP = "X";
const api = "http://127.0.0.1:8000/move";

let board = Array(9).fill(" ");
let gameOver = false;
let isWaiting = false;

const domBoard = document.getElementById("board");
const domStatus = document.getElementById("status");
const domDifficulty = document.getElementById("difficulty");
const domResetButton = document.getElementById("reset-btn");

const domCells = document.querySelectorAll(".cell");


function renderBoard() {
    domCells.forEach((cell, index) => {
        const v = board[index]
        cell.textContent = v === " " ? "" : v;

        cell.classList.remove("cell-x", "cell-o");
        if (v === simP) cell.classList.add("cell-x");
        else if (v === simIA) cell.classList.add("cell-o");

        cell.disabled = (v !== " ") || gameOver;
    })
}


