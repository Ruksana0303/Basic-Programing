import { useEffect, useState } from 'react';
import api from '../api/axios';

const ScheduledMessagesPage = () => {
  const [message, setMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [list, setList] = useState([]);

  const load = () => api.get('/scheduled-messages').then((res) => setList(res.data.messages));

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/scheduled-messages', { message, deliveryDate });
    setMessage('');
    setDeliveryDate('');
    load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="space-y-3 rounded border p-4">
        <h1 className="text-2xl font-semibold">Schedule Future Message</h1>
        <textarea className="w-full rounded border p-2" value={message} onChange={(e) => setMessage(e.target.value)} required />
        <input className="w-full rounded border p-2" type="datetime-local" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} required />
        <button className="rounded bg-indigo-600 px-4 py-2 text-white">Schedule</button>
      </form>
      <div className="space-y-2">
        {list.map((msg) => (
          <div className="rounded border p-3" key={msg._id}>
            <p>{msg.message}</p>
            <p className="text-sm text-slate-500">Delivery: {new Date(msg.deliveryDate).toLocaleString()}</p>
            <p className="text-sm">{msg.delivered ? 'Delivered' : 'Pending'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduledMessagesPage;
