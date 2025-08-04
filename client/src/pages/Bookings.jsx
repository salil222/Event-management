import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { CalendarDaysIcon, UserGroupIcon, PhotoIcon, SparklesIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const EVENT_TYPES = [
  { value: 'wedding', label: 'Wedding', color: 'blue' },
  { value: 'corporate', label: 'Corporate Event', color: 'purple' },
  { value: 'birthday', label: 'Birthday Party', color: 'pink' },
  { value: 'anniversary', label: 'Anniversary', color: 'yellow' },
  { value: 'babyshower', label: 'Baby Shower', color: 'green' },
  { value: 'festival', label: 'Festival', color: 'red' },
  { value: 'other', label: 'Other', color: 'gray' }
];

export default function Bookings() {
  const { token, user } = useAuth();
  const [type, setType] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/booking/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    
    try {
      const formData = new FormData();
      formData.append('type', type);
      formData.append('date', date);
      formData.append('guests', guests);
      formData.append('address', address);
      formData.append('phone', phone);

      if (image) formData.append('image', image);
      
      const res = await fetch('http://localhost:5000/api/booking', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || 'Booking failed');
        return;
      }
      
      setMessage('Booking created successfully!');
      setType(''); 
      setDate(''); 
      setGuests('');
      setAddress('');
      setPhone(''); 

      setImage(null);
      
      // Refresh bookings list
      fetchBookings();
    } catch (error) {
      setMessage('Failed to create booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const getEventTypeColor = (eventType) => {
    const event = EVENT_TYPES.find(e => e.value === eventType);
    return event ? event.color : 'gray';
  };

  const getEventTypeLabel = (eventType) => {
    const event = EVENT_TYPES.find(e => e.value === eventType);
    return event ? event.label : eventType;
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <XCircleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please login to view and manage your bookings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50 py-8">
      {/* Hero Banner */}
      <div className="relative flex flex-col items-center justify-center min-h-[20vh] py-6 px-4 mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/60 via-purple-400/40 to-pink-300/30 blur-2xl opacity-80 -z-10 rounded-2xl" />
        <div className="relative z-10 flex flex-col items-center w-full max-w-2xl mx-auto bg-white/40 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/40">
          <CalendarDaysIcon className="w-12 h-12 text-blue-500 mb-2 animate-bounce drop-shadow-lg" />
          <h1 className="text-3xl font-extrabold mb-2 text-blue-900 drop-shadow-lg text-center">My Bookings</h1>
          <p className="text-md text-blue-900/80 mb-2 max-w-xl text-center drop-shadow">Welcome back, {user.name}! View and manage your event bookings below.</p>
        </div>
      </div>

      {/* Booking Form */}
      <div className="max-w-2xl mx-auto mb-12 px-4">
        <div className="bg-white/80 rounded-2xl shadow-xl border border-blue-100 p-8 mb-6">
          <h2 className="text-xl font-bold text-blue-700 mb-4 flex items-center gap-2">
            <SparklesIcon className="w-6 h-6 text-blue-400" /> Book a New Event
          </h2>
          
          {message && (
            <div className={`mb-4 p-3 rounded-lg font-semibold text-center ${
              message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2 font-semibold text-gray-700 flex items-center gap-2">
                <UserGroupIcon className="w-5 h-5 text-blue-400" /> Event Type
              </label>
              <select 
                className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={type} 
                onChange={e => setType(e.target.value)} 
                required
              >
                <option value="">Select event type</option>
                {EVENT_TYPES.map(event => (
                  <option key={event.value} value={event.value}>
                    {event.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block mb-2 font-semibold text-gray-700 flex items-center gap-2">
                <CalendarDaysIcon className="w-5 h-5 text-blue-400" /> Event Date
              </label>
              <input 
                type="date" 
                className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                value={date} 
                onChange={e => setDate(e.target.value)} 
                min={new Date().toISOString().split('T')[0]}
                required 
              />
            </div>
            
            <div>
              <label className="block mb-2 font-semibold text-gray-700 flex items-center gap-2">
                <UserGroupIcon className="w-5 h-5 text-blue-400" /> Number of Guests
              </label>
              <input 
                type="number" 
                className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                value={guests} 
                onChange={e => setGuests(e.target.value)} 
                required 
                min="1" 
                max="1000"
                placeholder="Enter number of guests"
              />
            </div>
            
            <div>
              <label className="block mb-2 font-semibold text-gray-700">Event Address</label>
              <textarea 
                className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 h-20 resize-none"
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter the complete address where the event will be held"
                required
              />
            </div>
            
            <div>
              <label className="block mb-2 font-semibold text-gray-700">Phone Number</label>
              <input 
                type="tel" 
                className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                value={phone} 
                onChange={e => setPhone(e.target.value)} 
                required 
                pattern="[0-9]{10}"
                maxLength="10"
                placeholder="Enter 10-digit phone number"
              />
              <p className="text-sm text-gray-500 mt-1">Enter a 10-digit phone number</p>
            </div>
            

            
            <div>
              <label className="block mb-2 font-semibold text-gray-700 flex items-center gap-2">
                <PhotoIcon className="w-5 h-5 text-blue-400" /> Event Image (Optional)
              </label>
              <input 
                type="file" 
                accept="image/*" 
                onChange={e => setImage(e.target.files[0])} 
                className="w-full border border-blue-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating Booking...
                </>
              ) : (
                <>
                  <CheckCircleIcon className="w-5 h-5" />
                  Book Event
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Bookings List */}
      <div className="max-w-4xl mx-auto px-4">
        <h3 className="text-2xl font-semibold mb-6 text-blue-800 text-center">Your Bookings</h3>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-blue-600">Loading your bookings...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 bg-white/60 rounded-2xl">
                <CalendarDaysIcon className="w-20 h-20 text-gray-400 mb-4" />
                <h4 className="text-xl font-semibold text-gray-600 mb-2">No bookings yet</h4>
                <p className="text-gray-500 text-center">Start by booking your first event above!</p>
              </div>
            ) : (
              bookings.map(booking => (
                <div key={booking.id} className="rounded-2xl bg-white/90 shadow-lg border border-blue-100 overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="flex flex-col lg:flex-row">
                    {booking.image && (
                      <div className="lg:w-48 h-48 lg:h-auto">
                        <img 
                          src={`http://localhost:5000/uploads/${booking.image}`} 
                          alt="event" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xl font-bold text-blue-700">
                          {getEventTypeLabel(booking.type)}
                        </h4>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-${getEventTypeColor(booking.type)}-100 text-${getEventTypeColor(booking.type)}-700`}>
                          {booking.type}
                        </span>
                      </div>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                         <div>
                           <span className="font-semibold">Date:</span> {new Date(booking.date).toLocaleDateString()}
                         </div>
                         <div>
                           <span className="font-semibold">Guests:</span> {booking.guests}
                         </div>
                         <div>
                           <span className="font-semibold">Phone:</span> {booking.phone}
                         </div>
                         <div className="md:col-span-2">
                           <span className="font-semibold">Address:</span> {booking.address}
                         </div>
                         <div className="md:col-span-2">
                           <span className="font-semibold">Booking ID:</span> #{booking.id}
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
} 