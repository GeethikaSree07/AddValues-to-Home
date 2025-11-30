import React from "react";
import "./Recommendations.css";

const recommendations = [
  {
    title: "Renovation",
    tag: "Best Option",
    desc: "Consider upgrading your kitchen, flooring, and landscaping for higher resale value.",
    img: "/assets/Renovation.jpeg"
  },
  {
    title: "Interior Painting",
    tag: "Low Budget",
    desc: "Simple repainting dramatically increases buyer appeal and aesthetics.",
    img: "/assets/painting.jpeg"
  },
  {
    title: "Solar Panels",
    tag: "Energy Efficient",
    desc: "Installing solar panels reduces utility costs and increases long-term value.",
    img: "/assets/solarPanel.jpeg"
  },
  {
    title: "Smart Home System",
    tag: "Modern Upgrade",
    desc: "Add smart lights, security, and thermostats for next-level convenience.",
    img: "/assets/smarthome.jpeg"
  }
];

const Recommendations = () => {
  return (
    <div className="recommendations-container">
      <h2 className="recommendations-title">Recommendations</h2>

      <div className="recommendations-list">
        {recommendations.map((r, i) => (
          <div className="reco-card" key={i}>
            <img src={r.img} alt={r.title} className="reco-img" />

            <span className="reco-tag">{r.tag}</span>
            <h3 className="reco-title">{r.title}</h3>
            <p className="reco-description">{r.desc}</p>

            <button className="reco-btn">Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Recommendations;
