import crypto from 'crypto';

export const makeShareToken = () => crypto.randomBytes(32).toString('hex');
