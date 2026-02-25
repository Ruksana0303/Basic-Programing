import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3 rounded border p-6">
      <h1 className="text-2xl font-semibold">Login</h1>
      {error && <p className="text-rose-600">{error}</p>}
      <input className="w-full rounded border p-2" placeholder="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input className="w-full rounded border p-2" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <button className="w-full rounded bg-indigo-600 p-2 text-white">Login</button>
      <Link className="text-sm text-indigo-500" to="/forgot-password">Forgot password?</Link>
    </form>
  );
};

export default LoginPage;
