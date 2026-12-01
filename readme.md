# FlaskMate

A chess room for two players sharing a screen. Select a piece and a highlighted square to move. Drag a piece to move it, drag the empty board to orbit it, flip seats, or switch to a flat board at any point in the game.

The scorebook records algebraic notation. The playing room supports castling, en passant, promotion, undo, checkmate, and draws. On threefold repetition or after fifty moves per player without a pawn move or capture, the player to move can claim a draw. The claim dialog also supports declaring a qualifying intended move. Fivefold repetition and seventy-five moves end the game automatically. Games and board preferences are saved in the current browser. In 2D, use the arrow keys to navigate, then Enter or Space to select a square. Pieces can also be dragged in 2D.

## Run locally

The Flask checkout includes the built interface and all fonts. From the repository directory, run the following commands.

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
flask --app app run
```

Open the local URL printed by Flask. For a multi-worker deployment, set a persistent random `FLASK_SECRET_KEY` and start `gunicorn app:app`. Flask clients can use the original session-based `POST /move` endpoint and `POST /claim-draw`. Both accept `player_id` and return the board and result on success. A claim based on an intended move includes `intended_move` in UCI notation, such as `f6g8`. The playing room saves its own game in browser storage.

## Edit the interface

The UI lives in `templates/index.html` and `client/`. Three.js renders the sculpted pieces and chess.js enforces the rules. Browsers without WebGL use the 2D board.

```sh
npm ci
npm run build
```

The build updates the checked-in Flask assets in `static/build/` and writes a standalone static site to `dist/`.
