from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import backend.minimax as mM


class Request(BaseModel):
    board: list[str]
    simIA: str = "O"
    difficulty: int = 4

class Reply(BaseModel):
    move: int | None
    board: list[str]
    winner: str | None
    is_tie: bool
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En producción puedes restringirlo a tu dominio
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "API activated!"}

@app.post("/move", response_model=Reply)
async def move(req: Request):
    if len(req.board) != 9:
        raise HTTPException(status_code=400, detail="El tablero debe tener 9 casillas.")
    if req.simIA not in ("O", "X"):
        raise HTTPException(status_code=400, detail="simIA debe ser 'X' o 'O'.")
    if req.difficulty not in range(0, len(mM.dif_depth)):
        raise HTTPException(status_code=400, detail="Nivel de dificultad fuera de rango.")

    w = mM.checkWinner(req.board)
    t = mM.checkTie(req.board)
    if  w is not None or t:
        ai_move = None
        winner = w
        is_tie = t
        board = req.board.copy()
    else:
        ai_move = mM.thinkMove(req.board, req.simIA, req.difficulty)
        board = mM.makeMove(req.board, ai_move, req.simIA)
        winner = mM.checkWinner(board)
        is_tie = mM.checkTie(board)

    return Reply(
        move=ai_move,
        board=board,
        winner=winner,
        is_tie=is_tie,
    )




