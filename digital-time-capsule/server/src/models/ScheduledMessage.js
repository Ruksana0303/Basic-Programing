import mongoose from 'mongoose';

const scheduledMessageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    message: { type: String, required: true },
    deliveryDate: { type: Date, required: true, index: true },
    delivered: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('ScheduledMessage', scheduledMessageSchema);
