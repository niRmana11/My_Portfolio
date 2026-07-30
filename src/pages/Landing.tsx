import { Link } from 'react-router-dom';
import '../css/indexStyle.css';

export default function Landing() {
  return (
    <div className="hero">
      <div className="overlay">
        <h1 className="hero-title"><span>Nirmana</span> Herath</h1>
        <p className="hero-subtitle">Code. Conquer. Create.</p>
        <Link to="/home" className="enter-btn">Enter the Realm</Link>
      </div>
    </div>
  );
}
