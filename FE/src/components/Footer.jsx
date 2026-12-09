import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            <span className="brand-mark small">K</span>
            <span className="brand-name">kibi</span>
          </div>
          <p className="muted small">Plan less. Travel more.</p>
        </div>
        <div className="footer-links">
          <Link to="/discover">Discover</Link>
          <Link to="/plan">Plan a trip</Link>
          <Link to="/about">About</Link>
          <Link to="/my-trips">My trips</Link>
          <Link to="/saved">Saved</Link>
        </div>
        <p className="muted small footer-copy">&copy; {new Date().getFullYear()} Kibi. Built for the journey.</p>
      </div>
    </footer>
  );
}
