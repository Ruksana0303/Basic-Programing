import mongoose from 'mongoose';

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) throw new Error('MONGO_URI is required');

  await mongoose.connect(mongoUri, {
    dbName: process.env.MONGO_DB_NAME || 'digital_time_capsule'
  });
  console.log('MongoDB connected');
};
