import React, { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import { UserCircleIcon, CameraIcon } from '@heroicons/react/24/outline';

export default function Profile() {
  const { token, user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch('http://localhost:5000/api/user/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error('Failed to load profile');
        }
        const data = await res.json();
        setProfile(data);
        setName(data.name);
        setLoading(false);
      } catch (err) {
        setMessage('Failed to load profile');
        setLoading(false);
      }
    }
    if (token) fetchProfile();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setUpdating(true);
    
    const formData = new FormData();
    formData.append('name', name);
    if (avatar) formData.append('avatar', avatar);

    try {
      const res = await fetch('http://localhost:5000/api/user/profile', {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Update failed');
      setMessage('Profile updated successfully!');
      setProfile({ ...profile, name, avatar: data.avatar });
    } catch (err) {
      setMessage(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-blue-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <UserCircleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Failed to load profile</h2>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-blue-100 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Profile Settings</h1>
            <p className="text-gray-600">Manage your account information</p>
          </div>

          {message && (
            <div className={`mb-6 p-4 rounded-lg font-semibold text-center ${
              message.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}

          {/* Profile Info Display */}
          <div className="mb-8 text-center">
            <div className="relative inline-block">
              {profile.avatar ? (
                <img 
                  src={`http://localhost:5000/uploads/${profile.avatar}`} 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-blue-200 shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 rounded-full mx-auto mb-4 bg-blue-100 flex items-center justify-center border-4 border-blue-200">
                  <UserCircleIcon className="w-20 h-20 text-blue-400" />
                </div>
              )}
            </div>
            <div className="text-xl font-semibold text-gray-900">{profile.name}</div>
            <div className="text-gray-600">{profile.email}</div>
            <div className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
              profile.isAdmin 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-700'
            }`}>
              {profile.isAdmin ? 'Admin User' : 'Regular User'}
            </div>
          </div>

          {/* Profile Update Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-2 font-semibold text-gray-700">Full Name</label>
              <input 
                type="text" 
                className="w-full border border-blue-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                required 
                disabled={updating}
              />
            </div>
            
            <div>
              <label className="block mb-2 font-semibold text-gray-700 flex items-center gap-2">
                <CameraIcon className="w-5 h-5 text-blue-400" />
                Profile Picture
              </label>
              <input 
                type="file" 
                accept="image/*" 
                onChange={e => setAvatar(e.target.files[0])} 
                className="w-full border border-blue-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                disabled={updating}
              />
              <p className="text-sm text-gray-500 mt-1">Upload a new profile picture (optional)</p>
            </div>
            
            <button 
              type="submit" 
              disabled={updating}
              className="w-full bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {updating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Updating Profile...
                </>
              ) : (
                'Update Profile'
              )}
            </button>
          </form>

          {/* Account Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">User ID:</span>
                <span className="font-medium">#{profile.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{profile.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Account Type:</span>
                <span className="font-medium">{profile.isAdmin ? 'Administrator' : 'Standard User'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 