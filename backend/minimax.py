def showTablero(estado):
    for i in range(1, 9):
        print(estado[i] + " ")
        if (i + 1) % 3 == 0: print("\n")

prueba = [ "X", " ", "O"
           " ", "X", " ",
           " ", "O", "O"]

showTablero(prueba)

