//Constantes
const simIA = "O";
const simP = "X";
const scores = {p: 0, tie: 0, ia: 0};

const isLocal = window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost" || window.location.hostname === "";
const api = isLocal ? "http://127.0.0.1:8000/move" : "https://tic-tac-toe-onlie-api.onrender.com/move";

//Variables
let board = Array(9).fill(" ");
let gameOver = false;
let isWaiting = false;
let wLine  = [];

//Elementos del DOM
const domScoreP = document.getElementById("score-p");
const domScoreTie = document.getElementById("score-tie");
const domScoreIA = document.getElementById("score-ia");
const domBoard = document.getElementById("board");
const domStatus = document.getElementById("status");
const domDifficulty = document.getElementById("difficulty");
const domResetButton = document.getElementById("reset-btn");

const domCells = document.querySelectorAll(".cell");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function renderBoard() {
    domCells.forEach((cell, index) => {
        const v = board[index]
        cell.textContent = v === " " ? "" : v;

        cell.classList.remove("cell-x", "cell-o", "cell-winner");
        if (v === simP) cell.classList.add("cell-x");
        else if (v === simIA) cell.classList.add("cell-o");

        if(wLine.includes(index)) cell.classList.add("cell-winner");

        cell.disabled = (v !== " ") || gameOver;
    })
}

function cellClick(index){
    if(gameOver || isWaiting || board[index] !== " ") return;

    board[index] = simP;
    renderBoard();
    isWaiting = true;
    domBoard.classList.add("waiting");
    domStatus.textContent = "Turno de la IA";
    domStatus.classList.add("thinking");
    domResetButton.disabled = true;
    aiMove(index);
}

async function aiMove(index) {
    try {
        const paquete = {
                board: board,
                simIA: simIA,
                difficulty: Number(domDifficulty.value),
            };


        const [respuesta] = await Promise.all([fetch(api, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(paquete),
        }), delay(1000)]);

        if (!respuesta.ok) throw new Error(`Error en el servidor: ${respuesta.status}`);

        const data = await respuesta.json();

        board = data.board;
        if (data.winner === simIA || data.winner === simP) {
        gameOver = true;
        wLine = data.w_line ?? [];
        if (data.winner === simIA) {
            scores.ia++;
            domScoreIA.textContent = scores.ia;
            domStatus.textContent = "Ganó la IA, más suerte a la próxima...";
        } else {
            scores.p++;
            domScoreP.textContent = scores.p;
            domStatus.textContent = "¡Ganaste, enhorabuena!";
        }
    } else if (data.is_tie === true) {
        gameOver = true;
        scores.tie++;
        domScoreTie.textContent = scores.tie;
        domStatus.textContent = "Empate, reinicia la partida";
    } else domStatus.textContent = "Tu turno";
        renderBoard();

    }catch (error){
        console.error(error);

        board[index] = " "
        renderBoard();

        domStatus.textContent = "No se pudo conectar con el servidor.";
    }finally{
        stopWaiting();
    }
}

function stopWaiting() {
    isWaiting = false;
    domBoard.classList.remove("waiting");
    domStatus.classList.remove("thinking");
    domResetButton.disabled = false;
}

function reset(){
    board = Array(9).fill(" ");
    gameOver = false;
    wLine = [];
    stopWaiting();
    domStatus.textContent = "Tu turno";
    renderBoard();
}

domCells.forEach((cell) => {
    cell.addEventListener("click", () => {
        const pos = Number(cell.dataset.index);
        cellClick(pos);
    });
})

domResetButton.addEventListener("click", reset);
renderBoard();



