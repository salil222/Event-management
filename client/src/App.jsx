import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from './components/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Verify from './pages/Verify';
import Bookings from './pages/Bookings';
import Admin from './pages/Admin';
import Profile from './pages/Profile';
import About from './pages/About';
import Contact from './pages/Contact';
import {
  HomeIcon,
  CalendarDaysIcon,
  UserCircleIcon,
  UserGroupIcon,
  ArrowRightOnRectangleIcon,
  ArrowLeftOnRectangleIcon,
  UserPlusIcon,
  Cog6ToothIcon,
  SparklesIcon,
  EnvelopeIcon,
  InformationCircleIcon,
  PhoneIcon,
  GlobeAltIcon,
  AtSymbolIcon
} from '@heroicons/react/24/outline';

function Home() {
  return (
    <div className="relative w-full">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 animate-gradient-x">
        <div className="w-full h-full fixed top-0 left-0 pointer-events-none select-none">
          <div className="w-full h-full bg-gradient-to-br from-blue-200 via-purple-200 to-pink-100 blur-2xl opacity-80" />
        </div>
      </div>
      {/* Hero Section with Glassmorphism */}
      <div className="relative flex flex-col items-center justify-center min-h-[60vh] py-16 px-4 mt-4">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
          alt="Event Decor"
          className="absolute inset-0 w-full h-full object-cover opacity-30 z-0 rounded-xl"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-purple-900/40 z-10 rounded-xl" />
        <div className="relative z-20 flex flex-col items-center w-full max-w-2xl mx-auto bg-white/30 backdrop-blur-lg rounded-2xl shadow-2xl p-10 border border-white/40">
          <SparklesIcon className="w-16 h-16 text-blue-400 mb-2 animate-bounce drop-shadow-lg" />
          <h1 className="text-5xl font-extrabold mb-4 text-blue-900 drop-shadow-lg text-center">Delight Events & Décor</h1>
          <p className="text-xl text-blue-900/80 mb-6 max-w-2xl text-center drop-shadow">Welcome to the premier event booking platform. Book your next event with us and make it unforgettable!</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-200">
            <UserPlusIcon className="w-6 h-6" /> Get Started
          </Link>
        </div>
        {/* Floating Book Now Button */}
        <Link to="/bookings" className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white px-6 py-3 rounded-full shadow-2xl font-bold text-lg flex items-center gap-2 hover:scale-110 transition-transform animate-bounce-slow">
          <CalendarDaysIcon className="w-6 h-6" /> Book Now
        </Link>
      </div>
      {/* Divider */}
      <div className="flex items-center justify-center my-12">
        <div className="h-0.5 w-16 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full" />
        <SparklesIcon className="w-8 h-8 text-purple-400 mx-4" />
        <div className="h-0.5 w-16 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full" />
      </div>
      {/* Event Types Section */}
      <div className="max-w-6xl mx-auto mb-12 px-4">
        <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center drop-shadow">Event Types We Specialize In</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              title: 'Weddings',
              desc: 'Elegant, personalized weddings with stunning decor, lighting, and floral arrangements.',
              img: '/images/weddings.jpeg',
              color: 'blue',
            },
            {
              title: 'Corporate Events',
              desc: 'Professional galas, conferences, and team-building events with seamless execution.',
              img: '/images/corporate.jpeg',
              color: 'purple',
            },
            {
              title: 'Birthdays',
              desc: 'Fun, colorful, and memorable birthday parties for all ages, tailored to your vision.',
              img: '/images/birthday.jpg',
              color: 'pink',
            },
            {
              title: 'Anniversaries',
              desc: 'Celebrate milestones with style—romantic, elegant, and unforgettable anniversaries.',
              img: '/images/anniversary.jpeg',
              color: 'yellow',
            },
            {
              title: 'Baby Showers',
              desc: 'Charming and joyful baby showers with creative themes and delightful details.',
              img: '/images/babyshower.jpg',
              color: 'green',
            },
            {
              title: 'Festivals',
              desc: 'Vibrant festival setups with cultural flair, music, and immersive experiences.',
              img: '/images/festivals.jpeg',
              color: 'red',
            },
          ].map((event, i) => (
            <div
              key={event.title}
              className={`group rounded-2xl overflow-hidden shadow-xl bg-white hover:shadow-2xl hover:scale-105 transition-transform duration-300 border border-${event.color}-100 relative fade-in-up`}
              style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
            >
              <img src={event.img} alt={event.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <button className="self-end bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white px-4 py-1 rounded-lg font-semibold shadow hover:scale-105 transition-transform mb-2">Learn More</button>
              </div>
              <div className="p-5">
                <h3 className={`font-bold text-xl text-${event.color}-700 mb-2`}>{event.title}</h3>
                <p className="text-gray-600 text-sm">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const navLinks = [
  { to: '/', label: 'Home', icon: HomeIcon, show: () => true },
  { to: '/bookings', label: 'Bookings', icon: CalendarDaysIcon, show: user => !!user },
  { to: '/profile', label: 'Profile', icon: UserCircleIcon, show: user => !!user },
  { to: '/admin', label: 'Admin', icon: Cog6ToothIcon, show: user => user && user.isAdmin },
  { to: '/login', label: 'Login', icon: ArrowRightOnRectangleIcon, show: user => !user },
  { to: '/register', label: 'Register', icon: UserPlusIcon, show: user => !user },
  { to: '/about', label: 'About', icon: InformationCircleIcon, show: () => true },
  { to: '/contact', label: 'Contact', icon: EnvelopeIcon, show: () => true },
];

export default function App() {
  const { user, logout } = useAuth();
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50 relative overflow-x-hidden">
      <nav className="flex justify-between items-center p-4 bg-white/90 shadow-md mb-8 sticky top-0 z-10">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-blue-700 hover:text-blue-900">
          <UserGroupIcon className="w-8 h-8 text-blue-500" />
          Delight Events & Décor
        </Link>
        <div className="flex items-center gap-2">
          {navLinks.filter(link => link.show(user)).map(link => {
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-1 px-3 py-2 rounded hover:bg-blue-100 transition font-medium ${location.pathname === link.to ? 'bg-blue-200 text-blue-900' : 'text-blue-700'}`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            );
          })}
          {user && (
            <button
              onClick={logout}
              className="flex items-center gap-1 px-3 py-2 rounded hover:bg-red-100 text-red-600 font-medium transition"
            >
              <ArrowLeftOnRectangleIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-4 bg-white/80 rounded-xl shadow-lg mt-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute requireAdmin={true}><Admin /></ProtectedRoute>} />
          <Route path="/verify/:email" element={<Verify />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}
