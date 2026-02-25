import { useState } from 'react';
import api from '../api/axios';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/auth/forgot-password', { email });
    setMessage(data.message);
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3 rounded border p-6">
      <h1 className="text-2xl font-semibold">Forgot password</h1>
      <input className="w-full rounded border p-2" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
      <button className="w-full rounded bg-indigo-600 p-2 text-white">Send reset link</button>
      {message && <p className="text-green-600">{message}</p>}
    </form>
  );
};

export default ForgotPasswordPage;
