import { useState } from "react";
import "./Prediction.css";

export default function Prediction() {
  const [form, setForm] = useState({
    area: "",
    bedrooms: "",
    budget: "",
    renovation: "Basic",
  });

  const [result, setResult] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Simple calculation logic
    const baseValue = form.area * 1200; // base price per sqft
    let multiplier =
      form.renovation === "Premium"
        ? 1.25
        : form.renovation === "Moderate"
        ? 1.15
        : 1.05;

    const improvedValue = baseValue * multiplier + Number(form.budget);

    setResult(improvedValue.toFixed(0));
  }

  return (
    <div className="predict-container">
      <h1>Property Value Prediction</h1>

      <form className="predict-form" onSubmit={handleSubmit}>
        <input
          type="number"
          name="area"
          placeholder="Area in Sq.ft"
          value={form.area}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="bedrooms"
          placeholder="Number of Bedrooms"
          value={form.bedrooms}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="budget"
          placeholder="Budget for Improvements (₹)"
          value={form.budget}
          onChange={handleChange}
          required
        />

        <select name="renovation" value={form.renovation} onChange={handleChange}>
          <option>Basic</option>
          <option>Moderate</option>
          <option>Premium</option>
        </select>

        <button type="submit">Predict Value</button>
      </form>

      {result && (
        <div className="result-box">
          <h2>Estimated Property Value After Improvements:</h2>
          <p>₹ {result}</p>
        </div>
      )}
    </div>
  );
}
