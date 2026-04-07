import React, { useEffect, useState } from "react";

import InputForm from "./components/InputForm";
import Navbar from "./components/Navbar";
import ResultCard from "./components/ResultCard";
import { getHealth, predictFraud, trainModel } from "./services/api";

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [trainLoading, setTrainLoading] = useState(false);
  const [status, setStatus] = useState("Checking backend...");
  const modelReady = status === "Backend connected" || status.startsWith("Model trained.");
  const backendOnline = status === "Backend connected" || status.startsWith("Model trained.");

  useEffect(() => {
    let active = true;

    const checkHealth = async () => {
      try {
        await getHealth();
        if (active) {
          setStatus("Backend connected");
        }
      } catch {
        if (active) {
          setStatus("Backend not reachable. Start the FastAPI server on port 8000.");
        }
      }
    };

    checkHealth();

    return () => {
      active = false;
    };
  }, []);

  const handlePredict = async (features) => {
    setLoading(true);
    setError("");

    try {
      const response = await predictFraud(features);
      setResult(response);
    } catch (requestError) {
      setError(requestError?.response?.data?.detail || requestError.message || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTrain = async () => {
    setTrainLoading(true);
    setError("");

    try {
      const response = await trainModel();
      setStatus(`Model trained. ROC AUC: ${Number(response.roc_auc).toFixed(4)}`);
    } catch (trainError) {
      setError(trainError?.response?.data?.detail || trainError.message || "Training failed");
    } finally {
      setTrainLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="bg-orb bg-orb-one" />
      <div className="bg-orb bg-orb-two" />
      <Navbar />
      <main className="content">
        <section className="hero-grid">
          <div className="hero card glass">
            <div className="hero-copy">
              <p className="eyebrow">Credit card fraud detection</p>
              <h1>Monitor transaction risk with a premium fraud-screening dashboard.</h1>
              <p className="hero-text">
                Enter the transaction vector, train the model, and instantly score whether the card payment looks safe or suspicious.
              </p>

              <div className="hero-actions">
                <div className={`status-chip ${backendOnline ? "online" : "offline"}`}>{status}</div>
                <div className="hero-stat">
                  <span>Detection engine</span>
                  <strong>Random Forest + Threshold scoring</strong>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="credit-card-preview">
                <div className="card-topline">
                  <span className="card-network">VISA</span>
                  <span className="card-secure">Fraud shield</span>
                </div>

                <div className="chip-row">
                  <span className="chip" />
                  <span className="signal-dot" />
                </div>

                <div className="card-number">•••• •••• •••• 4829</div>

                <div className="card-footer">
                  <div>
                    <span>Card holder</span>
                    <strong>Transaction Monitor</strong>
                  </div>
                  <div>
                    <span>Status</span>
                    <strong>{modelReady ? "Armed" : "Waiting"}</strong>
                  </div>
                </div>
              </div>

              <div className="hero-metrics">
                <div>
                  <span>Backend</span>
                  <strong>{backendOnline ? "Ready" : "Offline"}</strong>
                </div>
                <div>
                  <span>Model</span>
                  <strong>Credit card classifier</strong>
                </div>
                <div>
                  <span>Input fields</span>
                  <strong>30 transaction features</strong>
                </div>
              </div>
            </div>
          </div>

          <aside className="signal-panel card glass">
            <p className="section-label">Fraud signals</p>
            <h2>What the model watches</h2>
            <ul className="signal-list">
              <li>Time of transaction</li>
              <li>PCA-derived feature vector V1 to V28</li>
              <li>Transaction amount</li>
              <li>Probability threshold for fraud labeling</li>
            </ul>
          </aside>
        </section>

        <section className="dashboard-grid">
          <InputForm onSubmit={handlePredict} onTrain={handleTrain} trainLoading={trainLoading} />
          <ResultCard result={result} loading={loading} error={error} />
        </section>
      </main>
    </div>
  );
}

export default App;