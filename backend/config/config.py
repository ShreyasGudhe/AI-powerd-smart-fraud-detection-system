from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "fraud_model.pkl"
DATA_PATH = BASE_DIR.parent / "archive" / "creditcard.csv"

TEST_SIZE = 0.2
RANDOM_STATE = 42
PROBABILITY_THRESHOLD = 0.5
