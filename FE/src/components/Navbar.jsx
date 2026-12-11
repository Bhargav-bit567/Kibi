import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const linkClass = ({ isActive }) => 'nav-pill-link relative z-10 block px-5 py-2 rounded-full text-[14px] font-medium transition-colors duration-300 ' + (isActive ? 'text-slate-900 bg-white shadow-sm border border-slate-50' : 'text-slate-700 hover:text-slate-900')
  return (
    <header className="relative z-50 px-6 lg:px-12 flex justify-between items-center w-full max-w-7xl mx-auto pt-6 pb-4">
      <Link to="/" className="logo-kibi flex items-center justify-center h-10 px-5 bg-white/90 backdrop-blur-md rounded-full font-heading font-bold text-[1.25rem] tracking-tight text-[#005da7] hover:bg-white transition-colors shadow-sm border border-white/20">Kibi</Link>
      <nav className="hidden md:flex items-center bg-white/85 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/40 shadow-sm relative">
        <ul className="flex items-center gap-1 lg:gap-2 text-[14px] relative z-10">
          <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
          <li><NavLink to="/discover" className={linkClass}>Discover</NavLink></li>
          <li><NavLink to="/plan" className={linkClass}>Plan Trip</NavLink></li>
          <li><NavLink to="/my-trips" className={linkClass}>My Trips</NavLink></li>
          <li><NavLink to="/about" className={linkClass}>About Us</NavLink></li>
        </ul>
      </nav>
      <div className="flex items-center gap-3">
        {user ? (
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/dashboard" className="px-4 py-2 rounded-full bg-white/90 text-slate-800 text-sm font-medium border border-white/40 shadow-sm hover:bg-white">Dashboard</NavLink>
            <button onClick={logout} className="px-4 py-2 rounded-full bg-[#0F1419] text-white text-sm font-medium hover:bg-slate-800 shadow-sm">Logout</button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/login" className="px-4 py-2 rounded-full bg-white/90 text-slate-800 text-sm font-medium border border-white/40 shadow-sm hover:bg-white">Login</NavLink>
            <NavLink to="/signup" className="px-4 py-2 rounded-full bg-[#0F1419] text-white text-sm font-medium hover:bg-slate-800 shadow-sm">Sign up</NavLink>
          </div>
        )}
        <details className="md:hidden relative">
          <summary className="list-none w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-800 cursor-pointer shadow-sm border border-white/20"><i className="fa-solid fa-bars"></i></summary>
          <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-lg rounded-2xl shadow-card border border-slate-100 p-3 flex flex-col gap-2 z-50">
            <NavLink to="/" end className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Home</NavLink>
            <NavLink to="/discover" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Discover</NavLink>
            <NavLink to="/plan" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Plan Trip</NavLink>
            <NavLink to="/my-trips" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">My Trips</NavLink>
            <NavLink to="/about" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">About Us</NavLink>
            {user ? (<><NavLink to="/dashboard" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Dashboard</NavLink><button onClick={logout} className="text-left px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Logout</button></>) : (<><NavLink to="/login" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Login</NavLink><NavLink to="/signup" className="px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50">Sign up</NavLink></>)}
          </div>
        </details>
      </div>
    </header>
  )
}
