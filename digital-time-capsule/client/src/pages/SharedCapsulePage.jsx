import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

const SharedCapsulePage = () => {
  const { token } = useParams();
  const [state, setState] = useState({ loading: true, capsule: null, error: '' });

  useEffect(() => {
    api.get(`/capsules/shared/${token}`)
      .then((res) => setState({ loading: false, capsule: res.data.capsule, error: '' }))
      .catch((err) => setState({ loading: false, capsule: null, error: err.response?.data?.message || 'Invalid link' }));
  }, [token]);

  if (state.loading) return <p>Loading...</p>;
  if (state.error) return <p className="text-rose-600">{state.error}</p>;

  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">{state.capsule.title}</h1>
      <p>{state.capsule.description}</p>
      <p className="rounded bg-slate-200 p-3 dark:bg-slate-800">{state.capsule.message}</p>
    </div>
  );
};

export default SharedCapsulePage;
