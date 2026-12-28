# Tres en Raya Online — IA Minimax con Poda Alfa-Beta

Aplicación web del clásico **Tres en Raya** (*Tic-Tac-Toe*) contra una inteligencia artificial implementada desde cero mediante el algoritmo de búsqueda con adversario **Minimax con poda Alfa-Beta**.

🔗 **Demo en vivo:** [tic-tac-toe-online-frontend-tau.vercel.app](https://tic-tac-toe-online-frontend-tau.vercel.app/)

---

## Características principales

- **5 niveles de dificultad** controlados por la profundidad del árbol de juego (`0`, `1`, `2`, `4` y `9`):
  - *Muy fácil*: elección aleatoria entre casillas disponibles.
  - *Fácil / Media / Difícil*: búsqueda limitada evaluada con una función heurística de líneas abiertas (`open_lines`).
  - *Imposible*: exploración completa hasta estados terminales (matemáticamente invencible), priorizando victorias rápidas (`100 + depth`) y variando de forma aleatoria entre jugadas con idéntica valoración óptima.
- **Optimización con Poda Alfa-Beta** y ordenación heurística de movimientos (centro → esquinas → aristas) para maximizar el descarte de ramas.
- **Arquitectura Cliente-Servidor desacoplada**:
  - **Frontend** estático sin dependencias externas (`HTML5`, `CSS3`, `JavaScript ES6+`) desplegado en **Vercel**.
  - **Backend** API REST en `Python` + `FastAPI` desplegado en **Render**, con validación estricta de esquemas mediante `Pydantic` y políticas `CORS`.
- **Experiencia de usuario cuidada**: resaltado animado de la línea ganadora, marcador de sesión, pre-calentamiento automático de la API y aviso informativo ante el arranque en frío (*cold start*) del plan gratuito de Render.

---

## Estructura del proyecto

```text
├── backend/
│   ├── __init__.py
│   ├── main.py          # API REST con FastAPI, CORS y modelos Pydantic
│   └── minimax.py       # Algoritmo Minimax + poda Alfa-Beta y heurística
├── frontend/
│   ├── favicon.svg      # Icono vectorial personalizado
│   ├── index.html       # Estructura semántica, SEO y Open Graph
│   ├── script.js        # Lógica de interfaz y comunicación asíncrona con la API
│   └── style.css        # Diseño responsivo y animaciones CSS aceleradas por GPU
└── requirements.txt     # Dependencias del backend
```

---

## Ejecución en local

1. **Clonar el repositorio y crear el entorno virtual:**

   ```bash
   git clone https://github.com/jfabmel/Tic-Tac-Toe-Online.git
   cd Tic-Tac-Toe-Online
   python -m venv .venv
   ```

2. **Activar el entorno e instalar dependencias:**

   ```bash
   # Windows (PowerShell)
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

3. **Iniciar el servidor FastAPI:**

   ```bash
   uvicorn backend.main:app --reload
   ```

4. **Abrir el frontend:**
   Abre `frontend/index.html` en tu navegador (o mediante Live Server en `http://127.0.0.1:5500`). El script detecta automáticamente el entorno local y apunta a `http://127.0.0.1:8000/move`.

---

## Autor

Desarrollado por **Javier Fabra** — [@jfabmel](https://github.com/jfabmel)
