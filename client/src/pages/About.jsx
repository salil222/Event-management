import React from 'react';
import { InformationCircleIcon, GlobeAltIcon, AtSymbolIcon, PhoneIcon, SparklesIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export default function About() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50 py-12">
      {/* Hero Banner */}
      <div className="relative flex flex-col items-center justify-center min-h-[40vh] py-10 px-4 mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/60 via-purple-400/40 to-pink-300/30 blur-2xl opacity-80 -z-10 rounded-2xl" />
        <div className="relative z-10 flex flex-col items-center w-full max-w-2xl mx-auto bg-white/40 backdrop-blur-lg rounded-2xl shadow-2xl p-10 border border-white/40">
          <UserGroupIcon className="w-16 h-16 text-blue-500 mb-2 animate-bounce drop-shadow-lg" />
          <h1 className="text-4xl font-extrabold mb-2 text-blue-900 drop-shadow-lg text-center">About Delight Events & Décor</h1>
          <p className="text-lg text-blue-900/80 mb-2 max-w-xl text-center drop-shadow">Turning your dreams into reality, one event at a time.</p>
        </div>
      </div>
      {/* Glassmorphism Card with Team and Story */}
      <div className="max-w-4xl mx-auto px-4 py-10 bg-white/80 rounded-2xl shadow-xl border border-blue-100 mb-12">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80" alt="Team" className="w-32 h-32 object-cover rounded-full shadow-lg border-4 border-blue-200" />
          <div>
            <h2 className="text-2xl font-bold text-blue-800 mb-2 flex items-center gap-2"><InformationCircleIcon className="w-7 h-7 text-blue-500" /> Our Story</h2>
            <p className="text-gray-700 text-lg mb-2">Delight Events & Décor is a passionate team of event planners, designers, and coordinators dedicated to making your special moments truly unforgettable. With years of experience and a love for creativity, we bring your vision to life—whether it’s a grand wedding, a corporate gala, or an intimate family celebration.</p>
            <p className="text-gray-600">We pride ourselves on attention to detail, personalized service, and a commitment to excellence. Let us handle the planning, so you can focus on making memories.</p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-blue-500 hover:text-blue-700"><GlobeAltIcon className="w-6 h-6" /></a>
              <a href="#" className="text-blue-500 hover:text-blue-700"><AtSymbolIcon className="w-6 h-6" /></a>
              <a href="#" className="text-blue-500 hover:text-blue-700"><PhoneIcon className="w-6 h-6" /></a>
            </div>
          </div>
        </div>
      </div>
      {/* Highlights / Timeline Section */}
      <div className="max-w-3xl mx-auto px-4 py-10 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl shadow-lg border border-purple-100">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 flex items-center gap-2"><SparklesIcon className="w-7 h-7 text-purple-400" /> Our Highlights</h2>
        <ul className="space-y-6">
          <li className="flex items-start gap-4">
            <span className="w-3 h-3 mt-2 rounded-full bg-blue-400 animate-pulse" />
            <div>
              <span className="font-semibold text-blue-700">100+ Events Planned</span>
              <p className="text-gray-600">From intimate gatherings to grand galas, we’ve delivered memorable experiences for every occasion.</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="w-3 h-3 mt-2 rounded-full bg-purple-400 animate-pulse" />
            <div>
              <span className="font-semibold text-purple-700">Award-Winning Designs</span>
              <p className="text-gray-600">Recognized for creativity and innovation in event décor and planning.</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <span className="w-3 h-3 mt-2 rounded-full bg-pink-400 animate-pulse" />
            <div>
              <span className="font-semibold text-pink-700">5-Star Client Reviews</span>
              <p className="text-gray-600">Our clients love us for our dedication, professionalism, and personal touch.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
} 