import React from "react";
import { aiSectionData } from "../data/dummyData";

export default function AISection() {
  return (
    <section className="ai-section">
      <h2>{aiSectionData.title}</h2>
      <p>{aiSectionData.description}</p>

      <div className="features-list">
        {aiSectionData.features.map((feature) => (
          <div key={feature.id} className="feature-item">
            <span className={`checkmark ${feature.checked ? "checked" : ""}`}>
              {feature.checked ? "✓" : "○"}
            </span>
            {feature.text}
          </div>
        ))}
      </div>

      <div className="ai-cta">
        <button className="btn primary">{aiSectionData.cta}</button>
        <span>{aiSectionData.price}</span>
      </div>
    </section>
  );
}
