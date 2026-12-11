import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Discover from './pages/Discover';
import PlanTrip from './pages/PlanTrip';
import Itinerary from './pages/Itinerary';
import MyTrips from './pages/MyTrips';
import TripDetails from './pages/TripDetails';
import SavedItineraries from './pages/SavedItineraries';
import Onboarding from './pages/Onboarding';
import Admin from './pages/Admin';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

const SHELLLESS = ['/', '/login', '/signup', '/onboarding', '/admin'];

export default function App() {
  const location = useLocation();
  const hideShell = SHELLLESS.includes(location.pathname);

  useEffect(() => {
    document.body.classList.add('page-transition-ready');
    requestAnimationFrame(() => document.body.classList.add('page-loaded'));
  }, []);

  return (
    <div className="app-shell flex flex-col min-h-screen">
      {!hideShell && <Navbar />}
      <main className="main-content flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/about" element={<About />} />
          <Route path="/plan" element={<ProtectedRoute><PlanTrip /></ProtectedRoute>} />
          <Route path="/itinerary/:id" element={<ProtectedRoute><Itinerary /></ProtectedRoute>} />
          <Route path="/my-trips" element={<ProtectedRoute><MyTrips /></ProtectedRoute>} />
          <Route path="/trips/:id" element={<ProtectedRoute><TripDetails /></ProtectedRoute>} />
          <Route path="/saved" element={<ProtectedRoute><SavedItineraries /></ProtectedRoute>} />
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="*"
            element={(
              <div className="max-w-3xl mx-auto px-6 py-24 text-center">
                <p className="text-brand-blue font-semibold text-xs uppercase tracking-wider mb-2">404</p>
                <h2 className="text-3xl font-bold text-slate-900 mb-3">Page not found</h2>
                <p className="text-slate-500">The page you requested does not exist.</p>
              </div>
            )}
          />
        </Routes>
      </main>
      {!hideShell && <Footer />}
    </div>
  );
}
