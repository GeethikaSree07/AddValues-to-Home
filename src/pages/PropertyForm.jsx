import { useState } from "react";
import "./PropertyForm.css";

const PropertyForm = () => {

  const [info, setInfo] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    budget: "",
    sqft: "",
    propertyType: "",
    improvements: ""
  });

  const handleChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const getRecommendations = () => {
    if (!info.propertyType && !info.budget && !info.sqft) return [];

    const recs = [];

    if (info.propertyType === "Apartment") {
      recs.push({
        title: "Apartment Combo Interior",
        sub: "Compact + Stylish",
        idea: "Modular Kitchen + Space Saving Storage + Lights",
        cost: "₹1.5L – ₹4L",
      });
    }

    if (info.propertyType === "Independent House") {
      recs.push({
        title: "Full House Upgrade",
        sub: "High Impact",
        idea: "False Ceiling + Exterior Design + Landscaping",
        cost: "₹2L – ₹8L",
      });
    }

    if (info.propertyType === "Duplex") {
      recs.push({
        title: "Luxury Duplex Interior",
        sub: "Premium Look",
        idea: "Glass Railing + Smart Lights + Wall Panels",
        cost: "₹3L – ₹10L",
      });
    }

    if (info.budget <= 200000) {
      recs.push({
        title: "Best Low Budget Ideas",
        sub: "Value for Money",
        idea: "Painting + LED lights + Wardrobes",
        cost: "₹60K – ₹1.8L",
      });
    }

    if (info.budget > 200000) {
      recs.push({
        title: "Premium Interior",
        sub: "Modern Finish",
        idea: "Smart Home + Modular Kitchen + False Ceiling",
        cost: "₹2.5L – ₹12L",
      });
    }

    // -------------------
    // Store & Contact Added
    // -------------------

    recs.push({
      title: "Nearest Home Interior Store",
      sub: "Recommended Local Stores",
      idea: "IKEA / Home Centre / Urban Ladder",
      cost: "Visit for best deals",
    });

    recs.push({
      title: "Contact Contractor",
      sub: "Talk to an Expert",
      idea: "Interior Specialist available for discussion",
      cost: "Call: +91 98765 43210",
    });

    return recs;
  };

  const recs = getRecommendations();

  return (
    <div className="form-container">
      <div className="form-card">

        <h2>Property Details</h2>
        <p className="tagline">Tell us about your property and get ideas</p>

        <form>

          <div className="form-group">
            <label>Full Name:</label>
            <input name="name" onChange={handleChange} placeholder="Enter your name"/>
          </div>

          <div className="form-group">
            <label>Phone Number:</label>
            <input name="phone" onChange={handleChange} placeholder="Ex: 9876543210"/>
          </div>

          <div className="form-group">
            <label>Email Address:</label>
            <input name="email" onChange={handleChange} placeholder="you@example.com"/>
          </div>

          <div className="form-group">
            <label>Location:</label>
            <input name="location" onChange={handleChange} placeholder="Hyderabad / Bangalore etc"/>
          </div>

          <div className="form-group">
            <label>Budget:</label>
            <input name="budget" onChange={handleChange} placeholder="Enter budget (₹)"/>
          </div>

          <div className="form-group">
            <label>Square Feet:</label>
            <input name="sqft" onChange={handleChange} placeholder="Ex: 1000 sqft"/>
          </div>

          <div className="form-group">
            <label>Property Type</label>
            <select name="propertyType" onChange={handleChange}>
              <option value="">Select</option>
              <option>Apartment</option>
              <option>Independent House</option>
              <option>Duplex</option>
            </select>
          </div>

          <div className="form-group full">
            <label>What improvements do you want?</label>
            <textarea
              name="improvements"
              onChange={handleChange}
              placeholder="Ex: Modular kitchen, flooring, painting"
            />
          </div>

          <button className="submit-btn" type="submit">
            Get Recommendations
          </button>
        </form>

        {recs.length > 0 && (
          <div className="rec-container">
            <h3 className="rec-title">Recommended Interior Ideas For You:</h3>

            <div className="rec-list">
              {recs.map((r, index) => (
                <div className="rec-card" key={index}>
                  <h4>{r.title}</h4>
                  <p className="rec-sub">{r.sub}</p>
                  <p className="rec-idea">{r.idea}</p>
                  <p className="rec-cost">Estimated cost: {r.cost}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PropertyForm;
