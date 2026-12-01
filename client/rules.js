// The first four FEN fields capture piece placement, turn, castling rights,
// and a legally available en passant capture (chess.js normalizes that field).
const positionKey = (fen) => fen.split(" ").slice(0, 4).join(" ");
const halfmoves = (fen) => Number(fen.split(" ")[4]);

export function assessPosition(game) {
  const history = game.history({ verbose: true });
  const current = game.fen();
  const counts = new Map();
  function count(fen) {
    const key = positionKey(fen);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  count(history[0]?.before ?? current);
  for (const move of history) count(move.after);

  let result = "*",
    reason = "";
  const claims = [];
  if (game.isCheckmate()) {
    result = game.turn() === "w" ? "0-1" : "1-0";
    reason = "Checkmate. " + (result === "1-0" ? "White" : "Black") + " wins.";
  } else {
    if (game.isStalemate()) reason = "Draw by stalemate.";
    else if (game.isInsufficientMaterial())
      reason = "Draw by insufficient material.";
    else if (counts.get(positionKey(current)) >= 5)
      reason = "Draw by fivefold repetition.";
    else if (halfmoves(current) >= 150)
      reason = "Draw by the seventy-five-move rule.";
    if (reason) result = "1/2-1/2";
  }

  if (!reason) {
    function claim(fen, requiredCount, value, label) {
      let reason;
      if ((counts.get(positionKey(fen)) ?? 0) >= requiredCount)
        reason = "Draw claimed by threefold repetition.";
      else if (halfmoves(fen) >= 100)
        reason = "Draw claimed under the fifty-move rule.";
      if (reason) claims.push({ value, label, reason });
    }
    claim(current, 3, "now", "Claim now");
    if (
      !claims.length &&
      (halfmoves(current) >= 99 || [...counts.values()].some((n) => n >= 2))
    ) {
      for (const move of game.moves({ verbose: true })) {
        claim(move.after, 2, move.lan, move.san);
      }
    }
  }
  const inCheck = game.isCheck();
  const checkedKing = inCheck
    ? game.findPiece({ type: "k", color: game.turn() })[0]
    : null;
  return { history, result, reason, claims, checkedKing };
}
