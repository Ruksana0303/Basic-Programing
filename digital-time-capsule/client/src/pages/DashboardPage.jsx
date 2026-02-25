import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { countdownLabel, progressPercent } from '../utils/date';

const DashboardPage = () => {
  const [capsules, setCapsules] = useState([]);

  useEffect(() => {
    api.get('/capsules').then((res) => setCapsules(res.data.capsules));
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Your Capsules</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {capsules.map((cap) => {
          const progress = progressPercent(cap.createdAt, cap.unlockDate);
          return (
            <Link key={cap._id} to={`/capsules/${cap._id}`} className="space-y-2 rounded border p-4 hover:bg-slate-50 dark:hover:bg-slate-900">
              <h2 className="text-xl font-semibold">{cap.title}</h2>
              <p>Unlock: {new Date(cap.unlockDate).toLocaleString()}</p>
              <p>Countdown: {countdownLabel(cap.unlockDate)}</p>
              <p>Status: {cap.isLocked ? 'Locked' : 'Unlocked'}</p>
              <div className="h-2 w-full rounded bg-slate-200 dark:bg-slate-700">
                <div className="h-2 rounded bg-indigo-600" style={{ width: `${progress}%` }} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardPage;
