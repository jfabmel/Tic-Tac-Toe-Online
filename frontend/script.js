//Constantes
const simIA = "O";
const simP = "X";
const scores = {p: 0, tie: 0, ia: 0};

const isLocal = window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost" || window.location.hostname === "";
const apiBase = isLocal ? "http://127.0.0.1:8000" : "https://tic-tac-toe-onlie-api.onrender.com";
const api = `${apiBase}/move`;
const AI_THINK_DELAY_MS = 750;
const COLD_START_DELAY_MS = 3200;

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
const domResetScoresButton = document.getElementById("reset-scores-btn");

const domCells = document.querySelectorAll(".cell");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Despierta el servidor gratuito de Render en segundo plano al abrir la página
function wakeUpServer() {
    if (!isLocal) {
        fetch(`${apiBase}/`, { mode: "no-cors", cache: "no-store" }).catch(() => {});
    }
}

function updateScoreResetButton() {
    const hasScores = scores.p > 0 || scores.tie > 0 || scores.ia > 0;
    domResetScoresButton.disabled = !hasScores || isWaiting;
}

function renderBoard() {
    domCells.forEach((cell, index) => {
        const v = board[index];
        cell.textContent = v === " " ? "" : v;
        cell.setAttribute("aria-label", v === " " ? `Casilla ${index + 1}, vacía` : `Casilla ${index + 1}, ${v}`);

        cell.classList.remove("cell-x", "cell-o", "cell-winner");
        if (v === simP) cell.classList.add("cell-x");
        else if (v === simIA) cell.classList.add("cell-o");

        if(wLine.includes(index)) cell.classList.add("cell-winner");

        cell.disabled = (v !== " ") || gameOver;
    });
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
    updateScoreResetButton();
    aiMove(index);
}

async function aiMove(index) {
    const slowServerTimer = setTimeout(() => {
        if (isWaiting) {
            domStatus.classList.add("status-waking");
            domStatus.textContent = "Activando servidor, por favor espere...";
        }
    }, COLD_START_DELAY_MS);

    try {
        const paquete = {
                board: board,
                simIA: simIA,
                difficulty: Number(domDifficulty.value),
            };


        const start = performance.now();
        const respuesta = await fetch(api, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(paquete),
        });

        if (!respuesta.ok) throw new Error(`Error en el servidor: ${respuesta.status}`);

        const data = await respuesta.json();

        // Pausa natural solo cuando la IA realiza un movimiento
        if (data.move !== null) {
            const elapsed = performance.now() - start;
            if (elapsed < AI_THINK_DELAY_MS) {
                await delay(AI_THINK_DELAY_MS - elapsed);
            }
        }

        domStatus.classList.remove("status-waking");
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
        } else {
            domStatus.textContent = "Tu turno";
        }
        renderBoard();

    } catch (error) {
        console.error(error);

        domStatus.classList.remove("status-waking");
        board[index] = " ";
        renderBoard();

        domStatus.textContent = "No se pudo conectar con el servidor.";
    } finally {
        clearTimeout(slowServerTimer);
        stopWaiting();
    }
}

function stopWaiting() {
    isWaiting = false;
    domBoard.classList.remove("waiting");
    domStatus.classList.remove("thinking", "status-waking");
    domResetButton.disabled = false;
    updateScoreResetButton();
}

function resetScores() {
    if (isWaiting) return;
    scores.p = 0;
    scores.tie = 0;
    scores.ia = 0;
    domScoreP.textContent = "0";
    domScoreTie.textContent = "0";
    domScoreIA.textContent = "0";
    updateScoreResetButton();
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
domResetScoresButton.addEventListener("click", resetScores);
renderBoard();
updateScoreResetButton();
wakeUpServer();



