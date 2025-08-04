import React from 'react';
import { EnvelopeIcon, PhoneIcon, AtSymbolIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50 py-12">
      {/* Hero Banner */}
      <div className="relative flex flex-col items-center justify-center min-h-[30vh] py-10 px-4 mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/60 via-blue-400/40 to-pink-300/30 blur-2xl opacity-80 -z-10 rounded-2xl" />
        <div className="relative z-10 flex flex-col items-center w-full max-w-2xl mx-auto bg-white/40 backdrop-blur-lg rounded-2xl shadow-2xl p-10 border border-white/40">
          <EnvelopeIcon className="w-16 h-16 text-purple-500 mb-2 animate-bounce drop-shadow-lg" />
          <h1 className="text-4xl font-extrabold mb-2 text-purple-800 drop-shadow-lg text-center">Contact Us</h1>
          <p className="text-lg text-purple-900/80 mb-2 max-w-xl text-center drop-shadow">We'd love to hear from you! Reach out for bookings, questions, or just to say hello.</p>
        </div>
      </div>
      {/* Glassmorphism Card with Contact Form */}
      <div className="max-w-3xl mx-auto px-4 py-10 bg-white/80 rounded-2xl shadow-xl border border-purple-100 mb-12">
        <form className="space-y-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <AtSymbolIcon className="w-5 h-5 text-purple-400 absolute left-3 top-3.5" />
              <input type="text" placeholder="Your Name" className="w-full border border-purple-200 rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400" required />
            </div>
            <div className="relative flex-1">
              <EnvelopeIcon className="w-5 h-5 text-purple-400 absolute left-3 top-3.5" />
              <input type="email" placeholder="Your Email" className="w-full border border-purple-200 rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400" required />
            </div>
          </div>
          <div className="relative">
            <MapPinIcon className="w-5 h-5 text-purple-400 absolute left-3 top-3.5" />
            <input type="text" placeholder="Subject (optional)" className="w-full border border-purple-200 rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400" />
          </div>
          <textarea placeholder="Your Message" className="w-full border border-purple-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 min-h-[100px]" required />
          <button type="submit" className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white px-8 py-2 rounded-lg font-semibold shadow hover:scale-105 transition-transform">Send Message</button>
        </form>
        <div className="mt-10 flex flex-col sm:flex-row gap-8 items-center justify-center text-gray-700 text-md">
          <div className="flex items-center gap-2"><PhoneIcon className="w-5 h-5 text-purple-400" /> +977 9861596666</div>
          <div className="flex items-center gap-2"><EnvelopeIcon className="w-5 h-5 text-purple-400" /> <a href="mailto:info@delightevents.com" className="text-blue-600 hover:underline">info@delightevents.com</a></div>
        </div>
      </div>
    </div>
  );
} 