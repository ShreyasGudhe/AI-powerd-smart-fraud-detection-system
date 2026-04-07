import pandas as pd


def clean_training_data(df: pd.DataFrame) -> pd.DataFrame:
    cleaned = df.copy()
    cleaned = cleaned.drop_duplicates()
    cleaned = cleaned.fillna(cleaned.median(numeric_only=True))
    return cleaned


def get_feature_columns(df: pd.DataFrame) -> list[str]:
    return [col for col in df.columns if col != "Class"]


def build_prediction_frame(payload: dict, feature_columns: list[str]) -> pd.DataFrame:
    row = {column: float(payload.get(column, 0.0)) for column in feature_columns}
    return pd.DataFrame([row], columns=feature_columns)
