import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CreateCapsulePage = () => {
  const [form, setForm] = useState({ title: '', description: '', message: '', unlockDate: '', recipients: '' });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    Array.from(files).forEach((f) => data.append('media', f));

    try {
      await api.post('/capsules', data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Create failed');
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded border p-6">
      <h1 className="text-2xl font-semibold">Create Locked Capsule</h1>
      {error && <p className="text-rose-600">{error}</p>}
      <input className="w-full rounded border p-2" placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <textarea className="w-full rounded border p-2" placeholder="Description" onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <textarea className="w-full rounded border p-2" placeholder="Message" onChange={(e) => setForm({ ...form, message: e.target.value })} required />
      <input className="w-full rounded border p-2" type="datetime-local" onChange={(e) => setForm({ ...form, unlockDate: e.target.value })} required />
      <input className="w-full rounded border p-2" placeholder="Recipients (comma separated emails)" onChange={(e) => setForm({ ...form, recipients: e.target.value })} />
      <input className="w-full rounded border p-2" type="file" multiple accept="image/*,video/*" onChange={(e) => setFiles(e.target.files)} />
      <button className="rounded bg-indigo-600 px-4 py-2 text-white">Create Capsule</button>
      <p className="text-sm text-slate-500">Once submitted, capsule cannot be edited.</p>
    </form>
  );
};

export default CreateCapsulePage;
