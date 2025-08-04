import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Verify() {
  const { email } = useParams();
  const [message, setMessage] = useState('Verifying...');
  const navigate = useNavigate();

  useEffect(() => {
    async function verifyEmail() {
      try {
        const res = await fetch(`/api/auth/verify/${email}`);
        if (!res.ok) throw new Error('Verification failed');
        setMessage('Email verified! You can now log in.');
        setTimeout(() => navigate('/login'), 2000);
      } catch {
        setMessage('Verification failed.');
      }
    }
    verifyEmail();
  }, [email, navigate]);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow text-center">
      <h2 className="text-2xl font-bold mb-4">Email Verification</h2>
      <div>{message}</div>
    </div>
  );
} 