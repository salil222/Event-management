import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { 
  UserGroupIcon, 
  CalendarDaysIcon, 
  Cog6ToothIcon, 
  ChartBarIcon,
  EyeIcon,
  CheckCircleIcon,
  XCircleIcon,
  TrashIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const EVENT_TYPES = {
  wedding: { label: 'Wedding', color: 'blue' },
  corporate: { label: 'Corporate Event', color: 'purple' },
  birthday: { label: 'Birthday Party', color: 'pink' },
  anniversary: { label: 'Anniversary', color: 'yellow' },
  babyshower: { label: 'Baby Shower', color: 'green' },
  festival: { label: 'Festival', color: 'red' },
  other: { label: 'Other', color: 'gray' }
};

export default function Admin() {
  const { token, user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('bookings');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    if (user && user.isAdmin) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, usersRes] = await Promise.all([
        fetch('http://localhost:5000/api/booking/all', { 
          headers: { Authorization: `Bearer ${token}` } 
        }),
        fetch('http://localhost:5000/api/admin/users', { 
          headers: { Authorization: `Bearer ${token}` } 
        })
      ]);
      
      if (bookingsRes.ok) {
        const bookingsData = await bookingsRes.json();
        setBookings(bookingsData);
      }
      
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        setUsers(usersData);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
      setMessage('Failed to load data');
    }
    setLoading(false);
  };

  const promoteToAdmin = async (id) => {
    setMessage('');
    try {
      const res = await fetch(`http://localhost:5000/api/admin/make-admin/${id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || 'Failed to promote user');
        return;
      }
      setMessage('User promoted to admin successfully!');
      fetchData(); // Refresh data
    } catch (error) {
      setMessage('Failed to promote user');
    }
  };

  const deleteBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to delete this booking? This action cannot be undone.')) return;
    
    try {
      const res = await fetch(`http://localhost:5000/api/booking/${bookingId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (res.ok) {
        setMessage('Booking deleted successfully!');
        fetchData(); // Refresh data
      } else {
        const data = await res.json();
        setMessage(data.message || 'Failed to delete booking');
      }
    } catch (error) {
      setMessage('Failed to delete booking');
    }
  };

  const getEventTypeInfo = (type) => {
    return EVENT_TYPES[type] || { label: type, color: 'gray' };
  };

  const getStats = () => {
    const totalBookings = bookings.length;
    const totalUsers = users.length;
    const totalAdmins = users.filter(u => u.isAdmin).length;
    const recentBookings = bookings.filter(b => {
      const bookingDate = new Date(b.createdAt || b.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return bookingDate > weekAgo;
    }).length;

    // Event type distribution
    const eventTypeStats = {};
    bookings.forEach(booking => {
      eventTypeStats[booking.type] = (eventTypeStats[booking.type] || 0) + 1;
    });

    return { totalBookings, totalUsers, totalAdmins, recentBookings, eventTypeStats };
  };

  const filteredAndSortedBookings = () => {
    let filtered = bookings;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(booking => 
        booking.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.phone.includes(searchTerm) ||
        booking.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by event type
    if (filterType !== 'all') {
      filtered = filtered.filter(booking => booking.type === filterType);
    }

    // Sort bookings
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'guests':
          return b.guests - a.guests;
        case 'type':
          return a.type.localeCompare(b.type);
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return filtered;
  };

  if (!user || !user.isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <XCircleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Access Required</h2>
          <p className="text-gray-600">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = getStats();
  const filteredBookings = filteredAndSortedBookings();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50 py-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-blue-100 p-8">
          <div className="flex items-center gap-3 mb-6">
            <Cog6ToothIcon className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-blue-900">Admin Dashboard</h1>
          </div>
          
          {message && (
            <div className={`mb-6 p-4 rounded-lg font-semibold ${
              message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Total Bookings</p>
                  <p className="text-3xl font-bold">{stats.totalBookings}</p>
                </div>
                <CalendarDaysIcon className="w-8 h-8" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers}</p>
                </div>
                <UserGroupIcon className="w-8 h-8" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Admins</p>
                  <p className="text-3xl font-bold">{stats.totalAdmins}</p>
                </div>
                <Cog6ToothIcon className="w-8 h-8" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-6 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-pink-100">Recent Bookings</p>
                  <p className="text-3xl font-bold">{stats.recentBookings}</p>
                </div>
                <ClockIcon className="w-8 h-8" />
              </div>
            </div>
          </div>

          {/* Event Type Distribution */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Event Type Distribution</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {Object.entries(stats.eventTypeStats).map(([type, count]) => {
                const eventInfo = getEventTypeInfo(type);
                return (
                  <div key={type} className={`bg-${eventInfo.color}-100 text-${eventInfo.color}-700 p-4 rounded-lg text-center`}>
                    <div className="text-2xl font-bold">{count}</div>
                    <div className="text-sm font-medium">{eventInfo.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
            <button
              onClick={() => setSelectedTab('bookings')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'bookings' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Bookings ({bookings.length})
            </button>
            <button
              onClick={() => setSelectedTab('users')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'users' 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Users ({users.length})
            </button>
          </div>

          {/* Bookings Tab */}
          {selectedTab === 'bookings' && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search bookings..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                </div>

                {/* Filter */}
                <div className="flex gap-2">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="all">All Types</option>
                    {Object.entries(EVENT_TYPES).map(([value, info]) => (
                      <option key={value} value={value}>{info.label}</option>
                    ))}
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="guests">Sort by Guests</option>
                    <option value="type">Sort by Type</option>
                  </select>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                All Bookings ({filteredBookings.length})
              </h3>
              
              {filteredBookings.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                  <CalendarDaysIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No bookings found.</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {filteredBookings.map(booking => {
                    const eventInfo = getEventTypeInfo(booking.type);
                    const bookingUser = users.find(u => u.id === booking.userId);
                    
                    return (
                      <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                        <div className="flex flex-col lg:flex-row gap-6">
                          {booking.image && (
                            <div className="lg:w-32 h-32 lg:h-auto flex-shrink-0">
                              <img 
                                src={`http://localhost:5000/uploads/${booking.image}`} 
                                alt="event" 
                                className="w-full h-full object-cover rounded-lg"
                              />
                            </div>
                          )}
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900">
                                  {eventInfo.label}
                                </h4>
                                <p className="text-sm text-gray-500">
                                  Booked by: {bookingUser ? bookingUser.name : 'Unknown User'} ({bookingUser ? bookingUser.email : 'N/A'})
                                </p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${eventInfo.color}-100 text-${eventInfo.color}-700`}>
                                {booking.type}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                              <div className="flex items-center gap-1">
                                <CalendarDaysIcon className="w-4 h-4 text-blue-400" />
                                <span className="font-medium">Date:</span> {new Date(booking.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-1">
                                <UserGroupIcon className="w-4 h-4 text-green-400" />
                                <span className="font-medium">Guests:</span> {booking.guests}
                              </div>
                              <div className="flex items-center gap-1">
                                <PhoneIcon className="w-4 h-4 text-purple-400" />
                                <span className="font-medium">Phone:</span> {booking.phone}
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="font-medium">ID:</span> #{booking.id}
                              </div>
                            </div>
                            
                            <div className="mb-4">
                              <div className="flex items-start gap-1">
                                <MapPinIcon className="w-4 h-4 text-red-400 mt-0.5" />
                                <span className="font-medium text-sm">Address:</span>
                              </div>
                              <p className="text-sm text-gray-600 ml-5">{booking.address}</p>
                            </div>
                            
                            <div className="flex gap-2">
                              <button
                                onClick={() => setSelectedBooking(booking)}
                                className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors text-sm"
                              >
                                <EyeIcon className="w-4 h-4" />
                                View Details
                              </button>
                              <button
                                onClick={() => deleteBooking(booking.id)}
                                className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors text-sm"
                              >
                                <TrashIcon className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Users Tab */}
          {selectedTab === 'users' && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">All Users</h3>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map(user => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                  <span className="text-sm font-medium text-blue-600">
                                    {user.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                <div className="text-sm text-gray-500">ID: {user.id}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              user.isAdmin 
                                ? 'bg-purple-100 text-purple-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {user.isAdmin ? 'Admin' : 'User'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {!user.isAdmin && (
                              <button
                                onClick={() => promoteToAdmin(user.id)}
                                className="text-blue-600 hover:text-blue-900 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-md transition-colors"
                              >
                                Make Admin
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Booking Details</h3>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                {selectedBooking.image && (
                  <img 
                    src={`http://localhost:5000/uploads/${selectedBooking.image}`} 
                    alt="event" 
                    className="w-full h-48 object-cover rounded-lg"
                  />
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-medium text-gray-600">Event Type:</span>
                    <p className="text-gray-900">{getEventTypeInfo(selectedBooking.type).label}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Date:</span>
                    <p className="text-gray-900">{new Date(selectedBooking.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Guests:</span>
                    <p className="text-gray-900">{selectedBooking.guests}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Phone:</span>
                    <p className="text-gray-900">{selectedBooking.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="font-medium text-gray-600">Address:</span>
                    <p className="text-gray-900">{selectedBooking.address}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Booking ID:</span>
                    <p className="text-gray-900">#{selectedBooking.id}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      deleteBooking(selectedBooking.id);
                      setSelectedBooking(null);
                    }}
                    className="flex-1 bg-red-100 text-red-700 py-2 px-4 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    Delete Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 