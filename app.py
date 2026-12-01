import os
import secrets

import chess
from flask import Flask, jsonify, render_template, request, session

app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY") or secrets.token_hex(32)


@app.get("/")
def index():
    # The playing room keeps its game locally. Legacy API clients use a signed session.
    session.setdefault("position", chess.STARTING_FEN)
    return render_template("index.html")


@app.post("/move")
def move():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict) or "position" not in session:
        return jsonify(success=False, error="Start a game first"), 400

    board = chess.Board(session["position"])
    expected_player = "1" if board.turn == chess.WHITE else "2"
    if str(payload.get("player_id")) != expected_player:
        return jsonify(success=False, error="Wait for your turn"), 400

    coords = [payload.get(key) for key in ("from_row", "from_col", "to_row", "to_col")]
    if any(type(value) is not int or not 0 <= value < 8 for value in coords):
        return jsonify(success=False, error="Invalid square"), 400
    start_row, start_col, end_row, end_col = coords
    start = chess.square(start_col, 7 - start_row)
    end = chess.square(end_col, 7 - end_row)
    piece = board.piece_at(start)
    if not piece or payload.get("piece", piece.symbol()) != piece.symbol():
        return jsonify(success=False, error="Select a piece on the board"), 400

    promotion = None
    if piece.piece_type == chess.PAWN and end_row in (0, 7):
        symbol = payload.get("promotion", "q")
        if not isinstance(symbol, str) or symbol.lower() not in ("q", "r", "b", "n"):
            return jsonify(success=False, error="Invalid promotion"), 400
        promotion = chess.PIECE_SYMBOLS.index(symbol.lower())
    candidate = chess.Move(start, end, promotion=promotion)
    if board.is_game_over() or candidate not in board.legal_moves:
        return jsonify(success=False, error="Illegal move"), 400

    board.push(candidate)
    session["position"] = board.fen()
    squares = [
        [board.piece_at(chess.square(file, rank)) for file in range(8)]
        for rank in reversed(range(8))
    ]
    return jsonify(success=True, board=[[p.symbol() if p else "" for p in row] for row in squares])


if __name__ == "__main__":
    app.run()
