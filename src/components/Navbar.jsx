import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo"> PROPERTY ENHANCER </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/recommendations">Recommendations</Link></li>
        <li><Link to="/submit-property">Submit Property</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/login" className="login-btn">Login</Link></li>
      </ul>
    </nav>
  );
}
