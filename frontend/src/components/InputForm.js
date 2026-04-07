import React, { useMemo, useState } from "react";

const featureNames = ["Time", ...Array.from({ length: 28 }, (_, i) => `V${i + 1}`), "Amount"];

const buildDefaultState = () =>
  featureNames.reduce((acc, key) => {
    acc[key] = "";
    return acc;
  }, {});

const buildSampleState = () => {
  const sampleValues = {
    Time: 0,
    Amount: 149.95,
  };

  featureNames.slice(1, -1).forEach((key, index) => {
    sampleValues[key] = ((index % 5) - 2) * 0.37;
  });

  return featureNames.reduce((acc, key) => {
    acc[key] = sampleValues[key] ?? 0;
    return acc;
  }, {});
};

function InputForm({ onSubmit, onTrain, trainLoading }) {
  const [formData, setFormData] = useState(buildDefaultState);

  const filledCount = useMemo(
    () => Object.values(formData).filter((value) => value !== "").length,
    [formData]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value === "" ? 0 : Number(value)])
    );

    onSubmit(payload);
  };

  const handleReset = () => setFormData(buildDefaultState());
  const handleSampleFill = () => setFormData(buildSampleState());

  return (
    <form className="card form glass" onSubmit={handleSubmit}>
      <div className="form-header">
        <div>
          <p className="section-label">Transaction profile</p>
          <h2>Credit card vector</h2>
          <p className="form-subtext">Fill the 30 fields used by the fraud model. Load the sample if you want a quick demo.</p>
        </div>
        <p className="field-count">
          <strong>{filledCount}</strong> / {featureNames.length} filled
        </p>
      </div>

      <div className="grid">
        {featureNames.map((field) => (
          <label key={field} className="field floating">
            <span>{field}</span>
            <input
              type="number"
              step="any"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder="0.0"
              inputMode="decimal"
            />
          </label>
        ))}
      </div>

      <div className="actions">
        <button type="submit" className="btn primary">Run prediction</button>
        <button type="button" className="btn ghost" onClick={handleReset}>Clear</button>
        <button type="button" className="btn ghost" onClick={handleSampleFill}>Load sample</button>
        <button type="button" className="btn accent" onClick={onTrain} disabled={trainLoading}>
          {trainLoading ? "Training..." : "Train model"}
        </button>
      </div>
    </form>
  );
}

export default InputForm;
