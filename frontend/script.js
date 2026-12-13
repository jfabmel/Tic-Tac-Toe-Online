//Constantes
const simIA = "O";
const simP = "X";
const api = "http://127.0.0.1:8000/move";

//Variables
let board = Array(9).fill(" ");
let gameOver = false;
let isWaiting = false;

//Elementos del DOM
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

function cellClick(index){
    if(gameOver || isWaiting || board[index] !== " ") return;

    board[index] = simP;
    renderBoard();
    isWaiting = true;
    domBoard.classList.add("waiting");
    domStatus.textContent = "Turno de la IA...";
    aiMove();
}

async function aiMove() {
    try {
        const paquete = {
                board: board,
                simIA: simIA,
                difficulty: Number(domDifficulty.value),
            };


        const respuesta = await fetch(api, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(paquete),
        });

        if (!respuesta.ok) throw new Error(`Error en el servidor: ${respuesta.status}`);

        const data = await respuesta.json();

        board = data.board;
        if (data.winner === simIA || data.winner === simP) {
            gameOver = true;
            domStatus.textContent = data.winner === simIA ? "Ganó la IA, más suerte a la próxima..." : "¡Ganaste, enhorabuena!";
        }
        else if (data.is_tie === true) {
            gameOver = true;
            domStatus.textContent = "Empate, reinicia la partida";
        }
        else domStatus.textContent = "Tu turno";
        renderBoard();

    }catch (error){
        console.error(error);

        domStatus.textContent = "No se pudo conectar con el servidor.";
    }finally{
        stopWaiting();
    }
}

function stopWaiting() {
    isWaiting = false;
    domBoard.classList.remove("waiting");
}

function reset(){
    board = Array(9).fill(" ");
    gameOver = false;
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

