import React, { useMemo, useState } from "react";

const featureNames = ["Time", ...Array.from({ length: 28 }, (_, i) => `V${i + 1}`), "Amount"];

const buildDefaultState = () =>
  featureNames.reduce((acc, key) => {
    acc[key] = "";
    return acc;
  }, {});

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

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>Transaction Features</h2>
        <p>{filledCount} / {featureNames.length} fields filled</p>
      </div>

      <div className="grid">
        {featureNames.map((field) => (
          <label key={field} className="field">
            <span>{field}</span>
            <input
              type="number"
              step="any"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder="0"
            />
          </label>
        ))}
      </div>

      <div className="actions">
        <button type="submit" className="btn primary">Predict</button>
        <button type="button" className="btn ghost" onClick={handleReset}>Reset</button>
        <button type="button" className="btn accent" onClick={onTrain} disabled={trainLoading}>
          {trainLoading ? "Training..." : "Train Model"}
        </button>
      </div>
    </form>
  );
}

export default InputForm;
