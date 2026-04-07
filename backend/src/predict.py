from __future__ import annotations

from pathlib import Path

import joblib

from config.config import MODEL_PATH, PROBABILITY_THRESHOLD
from src.preprocess import build_prediction_frame
from utils.helper import format_prediction_response


class FraudPredictor:
    def __init__(self, model_path: Path = MODEL_PATH):
        self.model_path = Path(model_path)
        self.bundle = None

    def load(self) -> None:
        if not self.model_path.exists() or self.model_path.stat().st_size == 0:
            raise FileNotFoundError(
                f"Model not found or empty at {self.model_path}. Run training first."
            )
        self.bundle = joblib.load(self.model_path)

    def predict(self, payload: dict) -> dict:
        if self.bundle is None:
            self.load()

        model = self.bundle["model"]
        feature_columns = self.bundle["feature_columns"]
        frame = build_prediction_frame(payload, feature_columns)

        fraud_probability = model.predict_proba(frame)[0][1]
        return format_prediction_response(fraud_probability, PROBABILITY_THRESHOLD)
