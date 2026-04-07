import React from "react";

function ResultCard({ result, loading, error }) {
  if (loading) {
    return (
      <div className="card result-card glass loading-state">
        <div className="pulse-ring" />
        <h3>Scanning card transaction</h3>
        <p>Evaluating the feature pattern against the trained fraud model.</p>
      </div>
    );
  }

  if (error) {
    return <div className="card result-card error">{error}</div>;
  }

  if (!result) {
    return (
      <div className="card result-card glass muted">
        <p className="section-label">Outcome</p>
        <h3>No prediction yet</h3>
        <p>Submit transaction features to view fraud probability and model confidence.</p>
      </div>
    );
  }

  const prediction = result.prediction;
  const probability = Math.max(0, Math.min(100, prediction.fraud_probability * 100));

  return (
    <div className={`card result-card glass ${prediction.is_fraud ? "fraud" : "normal"}`}>
      <div className="result-header">
        <div>
          <p className="section-label">Outcome</p>
          <h3>{prediction.label}</h3>
          <p className="result-kicker">A threshold-based decision from the trained classifier.</p>
        </div>
        <div className={`result-pill ${prediction.is_fraud ? "fraud" : "safe"}`}>
          {prediction.is_fraud ? "High risk" : "Low risk"}
        </div>
      </div>

      <div className="score-block">
        <div className="score-value">{probability.toFixed(2)}%</div>
        <div className="score-meta">Fraud probability</div>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${probability}%` }} />
      </div>

      <div className="result-details">
        <div>
          <span>Verdict</span>
          <strong>{prediction.is_fraud ? "Review transaction" : "Transaction looks safe"}</strong>
        </div>
        <div>
          <span>Confidence band</span>
          <strong>{probability.toFixed(2)}%</strong>
        </div>
      </div>

      <p className="result-note">Threshold-based classification from the backend model.</p>
    </div>
  );
}

export default ResultCard;
