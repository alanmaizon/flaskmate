import test from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { assessPosition } from "../client/rules.js";

const cycle = ["Nf3", "Nf6", "Ng1", "Ng8"];
test("the side to move may claim before or after a third occurrence and keep playing to five", () => {
  const game = new Chess();
  for (const move of [...cycle, ...cycle.slice(0, 3)]) game.move(move);
  let state = assessPosition(game);
  assert.deepEqual(
    state.claims.map((c) => c.value),
    ["f6g8"],
  );
  game.move("Ng8");
  state = assessPosition(game);
  assert.equal(state.result, "*");
  assert.equal(state.claims[0].value, "now");
  for (const move of [...cycle, ...cycle]) game.move(move);
  assert.equal(assessPosition(game).reason, "Draw by fivefold repetition.");
  const restored = new Chess();
  restored.loadPgn(game.pgn());
  assert.equal(assessPosition(restored).result, "1/2-1/2");
  restored.undo();
  assert.equal(assessPosition(restored).result, "*");
});
test("castling rights distinguish visually identical positions", () => {
  const game = new Chess("4k2r/8/8/8/8/8/8/4K2R w Kk - 0 1");
  for (const san of ["Rh2", "Rh7", "Rh1", "Rh8", "Rh2", "Rh7", "Rh1", "Rh8"])
    game.move(san);
  assert.equal(
    assessPosition(game).claims.some((c) => c.value === "now"),
    false,
  );
});
test("a claim on an intended fiftieth move excludes pawn moves", () => {
  const game = new Chess("7k/8/8/8/8/8/P7/K1R5 w - - 99 51");
  const { claims, result } = assessPosition(game);
  assert.equal(result, "*");
  assert.ok(claims.some((c) => c.value === "c1c2"));
  assert.ok(!claims.some((c) => c.value === "a2a3"));
  game.move("Rc2");
  assert.equal(assessPosition(game).claims[0].value, "now");
});
test("mate on the seventy-fifth move takes precedence over an automatic draw", () => {
  const game = new Chess("7k/5Q2/6K1/8/8/8/8/8 w - - 149 76");
  game.move("Qf8#");
  assert.equal(assessPosition(game).result, "1-0");
  game.undo();
  game.move("Qe7");
  assert.match(assessPosition(game).reason, /seventy-five/);
});
test("a pinned piece and an en passant capture exposing the king stay illegal", () => {
  const pinned = new Chess("4r2k/8/8/8/8/8/4R3/4K3 w - - 0 1");
  assert.ok(!pinned.moves({ square: "e2" }).includes("Rd2"));
  const ep = new Chess("7k/8/8/r4pPK/8/8/8/8 w - f6 0 1");
  assert.ok(!ep.moves({ square: "g5" }).includes("gxf6"));
});
