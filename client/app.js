import { Chess } from "chess.js";
import "./app.css";
import { assessPosition } from "./rules.js";
import icons from "flaskmate-icons";

const $ = (id) => document.getElementById(id);
function icon(element, name) {
  element.innerHTML = icons[name];
  element.firstElementChild.setAttribute("aria-hidden", "true");
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => icon(el, el.dataset.icon));

const finishes = {
  club: {
    name: "Club green",
    tile: "#536d53",
    light: "#ebddbe",
    rim: "#394639",
  },
  walnut: { name: "Walnut", tile: "#986947", light: "#e5cda9", rim: "#503b30" },
  slate: {
    name: "Midnight slate",
    tile: "#54697a",
    light: "#e0e0d4",
    rim: "#36434c",
  },
};
const names = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};
const symbols = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
const storageKey = "flaskmate.club.v1";
const game = new Chess();
let selected = null,
  view = "3d",
  finish = "club",
  blackSide = false,
  sound = false,
  board3d = null,
  available = true;
let claimed = null,
  feedback = "";
let focusSquare = "e2",
  dialogAction = null,
  audio = null;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) {
    if (saved.pgn) game.loadPgn(saved.pgn);
    claimed = saved.claimed ?? null;
    if (Object.hasOwn(finishes, saved.finish)) finish = saved.finish;
    if (saved.view === "2d") view = "2d";
    blackSide = saved.blackSide === true;
    sound = saved.sound === true;
  }
} catch {
  game.reset();
}
let position = assessPosition(game);
function claimRecord() {
  return position.claims.find((option) => option.value === claimed);
}
function outcome() {
  return claimRecord() ? "1/2-1/2" : position.result;
}
function updatePosition() {
  claimed = null;
  feedback = "";
  position = assessPosition(game);
}
function save() {
  game.setHeader("Result", outcome());
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        pgn: game.pgn(),
        claimed,
        view,
        finish,
        blackSide,
        sound,
      }),
    );
  } catch {
    /* Storage may be disabled in private browsing. */
  }
}
function tap() {
  if (!sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume().catch(() => {});
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      now = audio.currentTime;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(670, now);
    osc.frequency.exponentialRampToValueAtTime(155, now + 0.065);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch {
    /* Sound is optional. */
  }
}
function modal(title, message, choices, action) {
  $("dialog-title").textContent = title;
  $("dialog-copy").textContent = message;
  $("choices").replaceChildren(
    ...choices.map(([value, label]) => {
      const b = document.createElement("button");
      b.value = value;
      b.textContent = label;
      return b;
    }),
  );
  dialogAction = action;
  $("dialog").returnValue = "cancel";
  $("dialog").showModal();
}
$("dialog").addEventListener("close", () => {
  const act = dialogAction;
  dialogAction = null;
  if ($("dialog").returnValue !== "cancel") act?.($("dialog").returnValue);
});
function play(from, to, promotion) {
  game.move({ from, to, ...(promotion ? { promotion } : {}) });
  selected = null;
  updatePosition();
  focusSquare = to;
  tap();
  save();
  render();
  const ledger = document.querySelector(".ledger");
  ledger.scrollTop = ledger.scrollHeight;
}
function choose(square) {
  if (outcome() !== "*") return;
  feedback = "";
  if (selected === square) {
    selected = null;
    render();
    return;
  }
  if (selected) {
    const moves = game
      .moves({ square: selected, verbose: true })
      .filter((m) => m.to === square);
    if (moves.length) {
      const from = selected;
      if (moves[0].promotion) {
        modal(
          "Pawn promotion",
          "Choose the piece your pawn becomes.",
          [
            ["q", "Queen"],
            ["r", "Rook"],
            ["b", "Bishop"],
            ["n", "Knight"],
          ],
          (type) => play(from, square, type),
        );
      } else play(from, square);
      return;
    }
  }
  const ownPiece = game.get(square)?.color === game.turn();
  if (ownPiece) selected = square;
  else if (selected)
    feedback =
      "The " +
      names[game.get(selected).type] +
      " on " +
      selected +
      " cannot move to " +
      square +
      ".";
  else if (game.get(square))
    feedback = (game.turn() === "w" ? "White" : "Black") + " moves next.";
  focusSquare = square;
  render();
}
function message(legal) {
  const reason = claimRecord()?.reason || position.reason;
  if (reason) return reason;
  const side = game.turn() === "w" ? "White" : "Black";
  const check = position.checkedKing ? side + " is in check. " : "";
  if (feedback) return check + feedback;
  if (selected && !legal.length)
    return (
      check +
      "The " +
      names[game.get(selected).type] +
      " on " +
      selected +
      " has no legal moves."
    );
  if (selected)
    return check + selected + " selected. Choose a highlighted square.";
  return (
    check.trim() ||
    "Select a " + side.toLowerCase() + " piece to see its legal moves."
  );
}

function drawFlat(legal, last) {
  const grid = $("flat"),
    hadFocus = grid.contains(document.activeElement);
  const rows = game.board();
  const cells = rows.flatMap((row, r) =>
    row.map((p, f) => {
      const sq = "abcdefgh"[f] + (8 - r),
        btn = document.createElement("button");
      btn.className = [
        "sq",
        (r + f) % 2 ? "dark" : "",
        p?.color === "w" ? "whitepiece" : "",
        selected === sq ? "selected" : "",
        position.checkedKing === sq ? "in-check" : "",
        legal.includes(sq) ? "legal" : "",
        p ? "capture" : "",
        last?.from === sq || last?.to === sq ? "last" : "",
      ].join(" ");
      btn.dataset.square = sq;
      btn.tabIndex = sq === focusSquare ? 0 : -1;
      btn.setAttribute(
        "aria-label",
        sq +
          (p
            ? " " + (p.color === "w" ? "white " : "black ") + names[p.type]
            : " empty") +
          (legal.includes(sq) ? ", legal move" : "") +
          (position.checkedKing === sq ? ", in check" : ""),
      );
      btn.setAttribute("aria-pressed", String(selected === sq));
      if (p) {
        btn.textContent = symbols[p.type];
        btn.draggable = p.color === game.turn() && outcome() === "*";
      }
      const rank = f === (blackSide ? 7 : 0) ? String(8 - r) : "",
        file = r === (blackSide ? 0 : 7) ? "abcdefgh"[f] : "";
      if (rank || file) {
        const label = document.createElement("small");
        label.textContent = file + rank;
        btn.append(label);
      }
      return btn;
    }),
  );
  grid.replaceChildren(...(blackSide ? cells.reverse() : cells));
  if (hadFocus)
    grid.querySelector('[tabindex="0"]')?.focus({ preventScroll: true });
}
$("flat").onclick = (e) => {
  const sq = e.target.closest("button")?.dataset.square;
  if (sq) {
    focusSquare = sq;
    choose(sq);
  }
};
$("flat").onkeydown = (e) => {
  const delta = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[e.key];
  if (!delta) return;
  e.preventDefault();
  const cells = [...$("flat").children],
    index = cells.indexOf(document.activeElement);
  const f = (index % 8) + delta[0],
    r = Math.floor(index / 8) + delta[1];
  if (f < 0 || f > 7 || r < 0 || r > 7) return;
  const next = cells[r * 8 + f];
  cells[index].tabIndex = -1;
  next.tabIndex = 0;
  focusSquare = next.dataset.square;
  next.focus();
};
$("flat").ondragstart = (e) => {
  const sq = e.target.closest("button")?.dataset.square;
  if (sq) e.dataTransfer.setData("text/plain", sq);
};
$("flat").ondragover = (e) => e.preventDefault();
$("flat").ondrop = (e) => {
  e.preventDefault();
  const from = e.dataTransfer.getData("text/plain"),
    to = e.target.closest("button")?.dataset.square;
  if (/^[a-h][1-8]$/.test(from) && to && from !== to) drop(from, to);
};
function canDrag(square) {
  return outcome() === "*" && game.get(square)?.color === game.turn();
}
function startDrag(square) {
  selected = square;
  focusSquare = square;
  feedback = "";
  render();
}
function drop(from, to) {
  if (!canDrag(from)) return;
  selected = from;
  if (game.get(to)?.color === game.turn()) {
    feedback = "Your own piece occupies " + to + ".";
    render();
  } else choose(to);
}
function render() {
  const history = position.history,
    last = history.at(-1),
    legal = selected
      ? [
          ...new Set(
            game.moves({ square: selected, verbose: true }).map((m) => m.to),
          ),
        ]
      : [];
  const three = view === "3d" && available,
    theme = finishes[finish];
  $("viewport").hidden = !three;
  $("flat").hidden = three;
  board3d?.show(three);
  if (three)
    board3d?.render(game, selected, legal, last, theme, position.checkedKing);
  else drawFlat(legal, last);
  $("view3").setAttribute("aria-pressed", String(three));
  $("view2").setAttribute("aria-pressed", String(!three));
  $("view3").disabled = !available;
  $("view-label").textContent = three ? "3D BOARD" : "2D BOARD";
  icon(document.querySelector(".stage-tag i"), three ? "box" : "grid-2x2");
  const gesture = $("gesture");
  gesture.lastChild.textContent = three
    ? " Drag a piece to move"
    : " Select to move";
  icon(gesture.querySelector("i"), three ? "orbit" : "mouse-pointer-2");
  $("finish-name").textContent = theme.name;
  document.body.style.setProperty("--tile", theme.tile);
  document.body.style.setProperty("--light", theme.light);
  document
    .querySelectorAll("[data-finish]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.finish === finish)),
    );
  for (const [color, id] of [
    ["w", "white"],
    ["b", "black"],
  ]) {
    const active = game.turn() === color;
    let label = "";
    if (outcome() === "1/2-1/2") label = "Draw";
    else if (outcome() !== "*") label = active ? "" : "Winner";
    else if (active) label = position.checkedKing ? "In check" : "To move";
    $(id).querySelector(".turn").textContent = label;
  }
  const rows = [];
  for (let i = 0; i < history.length; i += 2) {
    const row = document.createElement("tr");
    for (const text of [
      i / 2 + 1,
      history[i].san,
      history[i + 1]?.san ?? "—",
    ]) {
      const cell = document.createElement("td");
      cell.textContent = text;
      row.append(cell);
    }
    rows.push(row);
  }
  $("moves").replaceChildren(...rows);
  $("empty").hidden = !!history.length;
  $("count").textContent =
    history.length + (history.length === 1 ? " move" : " moves");
  $("undo").disabled = !history.length && !claimRecord();
  $("undo-label").textContent = claimRecord() ? "Undo claim" : "Undo move";
  $("claim").hidden = !position.claims.length || outcome() !== "*";
  $("status").textContent = message(legal);
  $("sound").setAttribute("aria-pressed", String(sound));
  $("sound").setAttribute(
    "aria-label",
    sound ? "Turn sound off" : "Turn sound on",
  );
  $("sound").querySelector("span").textContent = sound
    ? "Sound on"
    : "Sound off";
  icon($("sound").querySelector("i"), sound ? "volume-2" : "volume-x");
}
$("sound").onclick = () => {
  sound = !sound;
  tap();
  save();
  render();
};
$("undo").onclick = () => {
  const move = claimRecord() ? null : game.undo();
  updatePosition();
  selected = null;
  if (move) focusSquare = move.from;
  save();
  render();
};
$("claim").onclick = () => {
  const now = position.claims[0]?.value === "now";
  modal(
    "Claim a draw?",
    now
      ? position.claims[0].reason.replace(
          "Draw claimed",
          "You can claim a draw",
        )
      : "Choose the move you intend to play. A successful claim ends the game before that move is played.",
    position.claims.map((c) => [c.value, c.label]),
    (value) => {
      if (!position.claims.some((c) => c.value === value)) return;
      claimed = value;
      selected = null;
      save();
      render();
    },
  );
};
$("new").onclick = () =>
  modal(
    "Start a new game?",
    game.history().length
      ? "This clears the current scorebook and resets the pieces."
      : "Set the pieces for a fresh match. White moves first.",
    [["new", "Start game"]],
    () => {
      game.reset();
      updatePosition();
      selected = null;
      blackSide = false;
      focusSquare = "e2";
      board3d?.flip(false);
      save();
      render();
    },
  );
$("flip").onclick = () => {
  blackSide = !blackSide;
  board3d?.flip(blackSide);
  save();
  render();
};
document.querySelectorAll("[data-finish]").forEach(
  (b) =>
    (b.onclick = () => {
      finish = b.dataset.finish;
      save();
      render();
    }),
);
async function loadBoard() {
  if (board3d || !available) return;
  try {
    const { createBoard } = await import("./board3d.js");
    if (board3d) return;
    board3d = createBoard($("viewport"), {
      onSelect: choose,
      canDrag,
      startDrag,
      drop,
      onFailure: fallback,
    });
    board3d.flip(blackSide);
    render();
  } catch (err) {
    console.warn("3D board unavailable", err);
    fallback();
  }
}
function fallback() {
  available = false;
  view = "2d";
  $("view3").title = "3D requires WebGL in this browser";
  render();
}
$("view2").onclick = () => {
  view = "2d";
  save();
  render();
};
$("view3").onclick = () => {
  view = "3d";
  save();
  render();
  loadBoard();
};
render();
if (view === "3d") loadBoard();
