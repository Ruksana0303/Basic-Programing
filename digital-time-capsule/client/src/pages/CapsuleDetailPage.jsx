import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

const CapsuleDetailPage = () => {
  const { id } = useParams();
  const [capsule, setCapsule] = useState(null);
  const [share, setShare] = useState('');

  useEffect(() => {
    api.get(`/capsules/${id}`).then((res) => setCapsule(res.data.capsule));
  }, [id]);

  const generateShare = async () => {
    const { data } = await api.post(`/capsules/${id}/share`, { expiryDays: 7 });
    setShare(data.shareUrl);
  };

  if (!capsule) return <p>Loading...</p>;
  if (capsule.isLocked) return <p>{capsule.statusMessage}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{capsule.title}</h1>
      <p>{capsule.description}</p>
      <p className="rounded bg-slate-200 p-3 dark:bg-slate-800">{capsule.message}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {capsule.media?.map((item) => (
          <div key={item.publicId}>
            {item.type === 'image' ? <img src={item.url} alt="media" className="rounded" /> : <video src={item.url} controls className="rounded" />}
          </div>
        ))}
      </div>
      <button onClick={generateShare} className="rounded bg-emerald-600 px-4 py-2 text-white">Generate share link</button>
      {share && <p className="break-all">{share}</p>}
    </div>
  );
};

export default CapsuleDetailPage;
