# FlaskMate

A chess room for two players sharing a screen. Select a piece and a highlighted square to move. Drag the 3D board to orbit it, flip seats, or switch to a flat board at any point in the game.

The scorebook records algebraic notation. The playing room supports castling, en passant, promotion, undo, checkmate, and draws. Games and board preferences are saved in the current browser. In 2D, use the arrow keys to navigate, then Enter or Space to select a square. Pieces can also be dragged in 2D.

## Run locally

The Flask checkout includes the built interface and all fonts. From the repository directory, run the following commands.

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
flask --app app run
```

Open the local URL printed by Flask. For a multi-worker deployment, set a persistent random `FLASK_SECRET_KEY` and start `gunicorn app:app`. The original session-based `POST /move` endpoint remains available to Flask clients. The playing room saves its own game in browser storage.

## Edit the interface

The UI lives in `templates/index.html` and `client/`. Three.js renders the sculpted pieces and chess.js enforces the rules. Browsers without WebGL use the 2D board.

```sh
npm ci
npm run build
```

The build updates the checked-in Flask assets in `static/build/` and writes a standalone static site to `dist/`.
