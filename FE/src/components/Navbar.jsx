import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function navClass({ isActive }) {
  return isActive ? 'nav-link active' : 'nav-link';
}

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">K</span>
          <span className="brand-name">kibi</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/discover" className={navClass}>Discover</NavLink>
          <NavLink to="/plan" className={navClass}>Plan a trip</NavLink>
          {isAuthenticated && <NavLink to="/my-trips" className={navClass}>My trips</NavLink>}
          {isAuthenticated && <NavLink to="/saved" className={navClass}>Saved</NavLink>}
          <NavLink to="/about" className={navClass}>About</NavLink>
          {isAuthenticated && user?.role === 'admin' && <NavLink to="/admin" className={navClass}>Admin</NavLink>}
        </nav>
        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-user" title="Dashboard">
                <span className="avatar">{(user?.name || 'U').slice(0, 1).toUpperCase()}</span>
                <span className="nav-user-name">{user?.name?.split(' ')[0]}</span>
              </Link>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
