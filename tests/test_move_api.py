import unittest

import chess

from app import app


class DrawRulesTest(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()
        self.client.get("/")
        self.board = chess.Board()

    def move(self, san):
        move = self.board.parse_san(san)
        response = self.client.post("/move", json={
            "player_id": 1 if self.board.turn else 2,
            "from_row": 7 - chess.square_rank(move.from_square),
            "from_col": chess.square_file(move.from_square),
            "to_row": 7 - chess.square_rank(move.to_square),
            "to_col": chess.square_file(move.to_square),
        })
        if response.status_code == 200:
            self.board.push(move)
        return response

    def test_repetition_across_requests_and_reload(self):
        for san in ["Nf3", "Nf6", "Ng1", "Ng8"] * 4:
            response = self.move(san)
            self.assertEqual(response.status_code, 200)
            self.client.get("/")
        self.assertEqual(response.json["reason"], "fivefold_repetition")
        self.assertEqual(self.move("e4").status_code, 400)

    def test_claim_on_intended_move_keeps_board(self):
        cycle = ["Nf3", "Nf6", "Ng1", "Ng8"]
        for san in cycle + cycle[:3]:
            self.move(san)
        self.assertEqual(self.client.post("/claim-draw", json={"player_id": 2}).status_code, 400)
        rejected = self.client.post("/claim-draw", json={"player_id": 2, "intended_move": "f6h5"})
        self.assertEqual(rejected.status_code, 400)
        draw = self.client.post("/claim-draw", json={"player_id": 2, "intended_move": "f6g8"})
        self.assertEqual(draw.json["result"], "1/2-1/2")
        self.assertEqual(draw.json["board"][2][5], "n")
        self.assertEqual(self.move("Ng8").status_code, 400)

    def test_resume_legacy_fen_and_claim_fifty_moves(self):
        self.board = chess.Board("7k/8/8/8/8/8/P7/K1R5 w - - 99 51")
        with self.client.session_transaction() as state:
            state["position"] = self.board.fen()
        self.assertEqual(self.move("Rc2").json["result"], "*")
        draw = self.client.post("/claim-draw", json={"player_id": 2})
        self.assertEqual(draw.json["reason"], "fifty_moves")
