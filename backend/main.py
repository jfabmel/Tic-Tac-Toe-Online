from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Literal
from pydantic import BaseModel, Field
import backend.minimax as mM


class Request(BaseModel):
    board: list[Literal["X", "O", " "]] = Field(min_length=9, max_length=9) # Lista de 9 elementos, los cuales deben ser X, O o espacio en blanco
    simIA: Literal["X", "O"] = "O" #Simbolo con el que juega la IA, puede ser X o O
    difficulty: int = Field(default = 4, ge = 0, lt = len(mM.dif_depth)) #Nivel de dificultat, entre 0 y 4, el máximo es el predeterminado

class Reply(BaseModel):
    move: int | None
    board: list[Literal["X", "O", " "]] = Field(min_length=9, max_length=9)
    winner: str | None
    w_line: tuple[int, int, int] | None = None
    is_tie: bool
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://tic-tac-toe-online-frontend-tau.vercel.app",
        "http://localhost:63342",
        "http://127.0.0.1:5500",],  # En producción restringir a tu dominio
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "API activated!"}

@app.post("/move", response_model=Reply)
async def move(req: Request):
    w = mM.checkWinner(req.board)
    t = (w is None) and mM.checkTie(req.board)
    if  w is not None or t:
        ai_move = None
        winner = w
        is_tie = t
        board = req.board.copy()
    else:
        ai_move = mM.thinkMove(req.board, req.simIA, req.difficulty)
        board = mM.makeMove(req.board, ai_move, req.simIA)
        winner = mM.checkWinner(board)
        is_tie = (winner is None) and mM.checkTie(board)

    return Reply(
        move=ai_move,
        board=board,
        winner=winner,
        w_line=mM.getWinningLine(board),
        is_tie=is_tie,
    )




