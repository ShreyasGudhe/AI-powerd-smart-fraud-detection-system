import React from "react";

function ResultCard({ result, loading, error }) {
  if (loading) {
    return <div className="card result-card">Scoring transaction...</div>;
  }

  if (error) {
    return <div className="card result-card error">{error}</div>;
  }

  if (!result) {
    return (
      <div className="card result-card muted">
        Submit transaction features to view fraud probability.
      </div>
    );
  }

  const prediction = result.prediction;

  return (
    <div className={`card result-card ${prediction.is_fraud ? "fraud" : "normal"}`}>
      <h3>{prediction.label}</h3>
      <p>
        Fraud Probability: <strong>{(prediction.fraud_probability * 100).toFixed(2)}%</strong>
      </p>
      <small>Threshold-based classification from backend model.</small>
    </div>
  );
}

export default ResultCard;
