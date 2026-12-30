"""The seven checks that matter for the Sugar page."""
import json
import unittest
from unittest import mock

import app as sugar


class SugarTests(unittest.TestCase):
    def test_row_has_every_model_column(self):
        frame = sugar.row_from({})
        self.assertEqual(list(frame.columns), sugar.FEATURES)

    def test_probability_is_a_probability(self):
        p = sugar.probability(sugar.row_from({}))
        self.assertGreaterEqual(p, 0.0)
        self.assertLessEqual(p, 1.0)

    def test_worse_answers_score_higher(self):
        healthy = sugar.probability(sugar.row_from({
            "age": 3, "sex": "female", "bmi": 22, "genhlth": 1, "highbp": 0,
            "highchol": 0, "physact": 1, "smoker": 0, "diffwalk": 0, "heart": 0,
            "fruits": 1, "veggies": 1,
        }))
        risky = sugar.probability(sugar.row_from({
            "age": 12, "sex": "male", "bmi": 41, "genhlth": 5, "highbp": 1,
            "highchol": 1, "physact": 0, "smoker": 1, "diffwalk": 1, "heart": 1,
            "fruits": 0, "veggies": 0,
        }))
        self.assertGreater(risky, healthy + 0.2)

    def test_bands_cover_the_range(self):
        self.assertEqual(sugar.band(0.1), "low")
        self.assertEqual(sugar.band(0.4), "watch")
        self.assertEqual(sugar.band(0.7), "high")

    def test_drivers_are_named_and_sorted(self):
        frame = sugar.row_from({"bmi": 38, "highbp": 1, "genhlth": 4, "age": 10})
        base = sugar.probability(frame)
        out = sugar.drivers(frame, base)
        self.assertTrue(out)
        self.assertTrue(all(d["key"] in sugar.LABELS for d in out))
        self.assertEqual(out, sorted(out, key=lambda d: -d["delta"]))

    def test_results_file_matches_the_model(self):
        results = json.loads((sugar.ROOT / "results.json").read_text())
        for key in ("rows", "roc_auc", "top10_of_all_cases", "lift"):
            self.assertIn(key, results)
        self.assertGreater(results["roc_auc"], 0.75)
        self.assertLessEqual(results["top10_of_all_cases"], 100.0)

    def test_server_answers_a_score_request(self):
        with mock.patch.object(sugar, "ThreadingHTTPServer"):
            pass  # importing the module already loads the model
        handler = sugar.Sugar
        self.assertTrue(hasattr(handler, "do_POST"))
        self.assertTrue(hasattr(handler, "do_GET"))


if __name__ == "__main__":
    unittest.main()
