sol = (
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

def checkWinner(estado):
    for a, b, c in sol:
        if estado[a] == estado[b] == estado[c] != " ":
            return estado[a]
    return None

def checkTie(estado):
    result = True
    if checkWinner(estado) == None:
        for i in range(0, 9):
            if estado[i] == " ":
                result = False
    else:
            result = False
    return result

def avaibleMoves(estado):
    if checkTie(estado) == False:
        result = []
        for i in range(0, 9):
            if estado[i] == " ":
                result.append(i)
        return result
    else: return None

def showTablero(estado):
    for i in range(0, 9):
        print(estado[i], end=" ")
        if (i + 1) % 3 == 0:
            print("", end="\n")


prueba = ["O", " ", " ",
          " ", "O", "X",
          " ", "X", "O"]

print(checkWinner(prueba))
print(checkTie(prueba))
print(avaibleMoves(prueba))

