import { useNavigate } from "react-router-dom";
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <h1>Add Value To Your Home</h1>
        <p>Affordable upgrades + Personalized recommendations</p>
        <button
          className="cta"
          onClick={() => navigate("/submit-property")}
        >
          Get Started
        </button>
      </section>

      <section className="ideas">
        <h2>Popular Improvement Ideas</h2>
        <div className="cards">
          <div className="card">
            <img src="/assets/backyard.jpeg" alt="Garden Improvement" />
            <h3>Garden Improvement</h3>
            <p>Add green space and increase resale value</p>
          </div>

          <div className="card">
            <img src="/assets/kitchenLights.jpeg" alt="Kitchen Upgrade" />
            <h3>Kitchen Upgrade</h3>
            <p>Low-cost modular cabinet and flooring ideas</p>
          </div>

          <div className="card">
            <img src="/assets/smarthome.jpeg" alt="Smart Home Setup" />
            <h3>Smart Home Setup</h3>
            <p>Affordable automation for middle-class homes</p>
          </div>
        </div>
      </section>
    </div>
  );
}
