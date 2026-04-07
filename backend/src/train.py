from __future__ import annotations

from pathlib import Path

import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score
from sklearn.model_selection import train_test_split

from config.config import DATA_PATH, MODEL_PATH, RANDOM_STATE, TEST_SIZE
from src.preprocess import clean_training_data, get_feature_columns


def train_and_save_model() -> dict:
    if not Path(DATA_PATH).exists():
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")

    df = pd.read_csv(DATA_PATH)
    df = clean_training_data(df)

    feature_columns = get_feature_columns(df)
    x = df[feature_columns]
    y = df["Class"]

    x_train, x_test, y_train, y_test = train_test_split(
        x,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
        stratify=y,
    )

    model = RandomForestClassifier(
        n_estimators=300,
        random_state=RANDOM_STATE,
        n_jobs=-1,
        class_weight="balanced",
    )
    model.fit(x_train, y_train)

    y_pred = model.predict(x_test)
    y_prob = model.predict_proba(x_test)[:, 1]
    roc_auc = roc_auc_score(y_test, y_prob)

    report = classification_report(y_test, y_pred, output_dict=True)

    bundle = {
        "model": model,
        "feature_columns": feature_columns,
    }
    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(bundle, MODEL_PATH)

    return {
        "roc_auc": float(roc_auc),
        "report": report,
        "model_path": str(MODEL_PATH),
    }


if __name__ == "__main__":
    result = train_and_save_model()
    print(f"Model saved at: {result['model_path']}")
    print(f"ROC AUC: {result['roc_auc']:.6f}")
