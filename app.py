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


def current_board():
    # Keep only the reversible sequence since the last irreversible move.
    # Older sessions resume from the position they already have.
    board = chess.Board(session.get("checkpoint", session["position"]))
    for uci in session.get("reversible_moves", []):
        board.push_uci(uci)
    return board


def validate_turn(payload, board):
    expected_player = "1" if board.turn == chess.WHITE else "2"
    if str(payload.get("player_id")) != expected_player:
        return "Wait for your turn"
    if session.get("claimed_draw") or board.is_game_over():
        return "Game over"
    return None


def board_response(board):
    squares = [
        [board.piece_at(chess.square(file, rank)) for file in range(8)]
        for rank in reversed(range(8))
    ]
    outcome = board.outcome()
    reason = session.get("claimed_draw")
    if not reason and outcome:
        reason = outcome.termination.name.lower()
    result = outcome.result() if outcome else "*"
    return jsonify(
        success=True,
        board=[[p.symbol() if p else "" for p in row] for row in squares],
        result="1/2-1/2" if session.get("claimed_draw") else result,
        reason=reason,
    )


def claim_draw(board, payload):
    intended = payload.get("intended_move")
    candidate = board.copy()
    if intended is not None:
        if not isinstance(intended, str):
            return jsonify(success=False, error="Invalid intended move"), 400
        try:
            proposed = chess.Move.from_uci(intended)
        except ValueError:
            return jsonify(success=False, error="Invalid intended move"), 400
        if proposed not in candidate.legal_moves:
            return jsonify(success=False, error="Illegal intended move"), 400
        candidate.push(proposed)
    if candidate.is_repetition(3):
        session["claimed_draw"] = "threefold_repetition"
    elif candidate.halfmove_clock >= 100:
        session["claimed_draw"] = "fifty_moves"
    else:
        return jsonify(success=False, error="Draw claim unavailable"), 400
    return board_response(board)



@app.post("/move")
@app.post("/claim-draw")
def move():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict) or "position" not in session:
        return jsonify(success=False, error="Start a game first"), 400

    board = current_board()
    error = validate_turn(payload, board)
    if error:
        return jsonify(success=False, error=error), 400
    if request.path == "/claim-draw":
        return claim_draw(board, payload)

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
    if candidate not in board.legal_moves:
        return jsonify(success=False, error="Illegal move"), 400

    irreversible = board.is_irreversible(candidate)
    board.push(candidate)
    if irreversible:
        session["checkpoint"] = board.fen()
        session["reversible_moves"] = []
    else:
        session.setdefault("checkpoint", session["position"])
        session["reversible_moves"] = [*session.get("reversible_moves", []), candidate.uci()]
    session["position"] = board.fen()
    return board_response(board)


if __name__ == "__main__":
    app.run()
