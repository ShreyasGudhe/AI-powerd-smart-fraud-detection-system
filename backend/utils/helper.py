def format_prediction_response(probability: float, threshold: float) -> dict:
    is_fraud = probability >= threshold
    return {
        "is_fraud": bool(is_fraud),
        "label": "Fraud" if is_fraud else "Normal",
        "fraud_probability": round(float(probability), 6),
    }
