winning_comb = (
    # Filas
    (0, 1, 2),
    (3, 4, 5),
    (6, 7, 8),
    # Columnas
    (0, 3, 6),
    (1, 4, 7),
    (2, 5, 8),
    # Diagonales
    (0, 4, 8),
    (2, 4, 6),
)

difficulty = (
    (0, 3),
    (1, 6),
    (2, 9)
)

def checkWinner(state):
    for a, b, c in winning_comb:
        if state[a] == state[b] == state[c] != " ":
            return state[a]
    return None

def checkTie(state):
    result = True
    if checkWinner(state) == None:
        for i in range(0, 9):
            if state[i] == " ":
                result = False
    else:
            result = False
    return result

def makeMove(state, pos: int, sim: str):
    if state[pos] == " ":
        res = state
        res[pos] = sim
        return res
    else: return state

def availableMoves(state):
    result = []
    if checkTie(state) == False:
        for i in {4, 0, 2, 6, 8, 1, 3, 5, 7}: #ordena los movimientos en función de lo prioritarios que sean
            if state[i] == " ":
                result.append(i)
    return result

def minimax(state, isMax,depth = 9, simP = "X", simIA = "O", alpha = float("-inf"), beta = float("inf")):

    #region state Terminal
    winner = checkWinner(state)
    if winner is not None:
        prize = 100 + depth
        return prize if winner == simIA else -prize

    if checkTie(state):
        return 0
    #endregion

    #Profundidad máxima
    if depth == 0: return open_lines(state, simP, simIA)
    
    #region MINIMAX
    #si juega MAX
    if isMax:
        v = float("-inf")

        for move in availableMoves(state):
            state[move] = simIA
            v = max(v, minimax(state, False, depth - 1, simP, simIA, alpha, beta))
            state[move] = " "
            alpha = max(alpha, v)
            if beta <= alpha: #si beta <= alpha poda
                break

    #si juega MIN
    else:
        v = float("inf")
        for move in availableMoves(state):
            state[move] = simP
            v = min(v, minimax(state, True, depth - 1, simP, simIA, alpha, beta))
            state[move] = " "
            beta = min(beta, v)
            if beta <= alpha: #si beta <= alpha poda
                break
    #endregion

    return v

def open_lines(state, simP = "X", simIA = "O"):
    score = 0

    for a, b, c in winning_comb:
        line = (state[a], state[b], state[c])
        count_ia = line.count(simIA)
        count_p = line.count(simP)

        if count_p == 0:
            if count_ia == 2: score +=  10
            elif count_ia == 1: score +=  1

        elif count_ia == 0:
            if count_p == 2: score += -10
            elif count_p == 1: score += -1

    return score

def showState(state):
    for i in range(0, 9):
        print(state[i], end=" ")
        if (i + 1) % 3 == 0:
            print("", end="\n")
    print("", end="\n")



#region Pruebas
prueba = ["O", " ", " ",
          " ", "O", "X",
          " ", "X", "O"]

showState(prueba)
newstate = makeMove(prueba, 2, "X")
showState(newstate)

#endregion


