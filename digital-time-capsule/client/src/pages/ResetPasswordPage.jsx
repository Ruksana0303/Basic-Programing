import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

const ResetPasswordPage = () => {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post(`/auth/reset-password/${token}`, { password });
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed');
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3 rounded border p-6">
      <h1 className="text-2xl font-semibold">Reset Password</h1>
      <input className="w-full rounded border p-2" type="password" placeholder="New password" onChange={(e) => setPassword(e.target.value)} required />
      <button className="w-full rounded bg-indigo-600 p-2 text-white">Reset</button>
      {message && <p className="text-green-600">{message}</p>}
      {error && <p className="text-rose-600">{error}</p>}
    </form>
  );
};

export default ResetPasswordPage;
