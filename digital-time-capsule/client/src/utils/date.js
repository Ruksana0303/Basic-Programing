export const countdownLabel = (dateStr) => {
  const ms = new Date(dateStr).getTime() - Date.now();
  if (ms <= 0) return 'Unlocked';
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  return `${days}d ${hours}h remaining`;
};

export const progressPercent = (createdAt, unlockDate) => {
  const start = new Date(createdAt).getTime();
  const end = new Date(unlockDate).getTime();
  const now = Date.now();
  if (now >= end) return 100;
  const total = end - start;
  if (total <= 0) return 100;
  return Math.max(0, Math.min(100, ((now - start) / total) * 100));
};
