import mongoose from 'mongoose';

const capsuleSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    message: { type: String, required: true },
    media: [
      {
        url: { type: String, required: true },
        type: { type: String, enum: ['image', 'video'], required: true },
        publicId: { type: String, required: true }
      }
    ],
    unlockDate: { type: Date, required: true, index: true },
    isLocked: { type: Boolean, default: true, index: true },
    recipients: [{ type: String, lowercase: true, trim: true }],
    shareToken: { type: String, index: true },
    shareExpiry: { type: Date },
    reminderSent: { type: Boolean, default: false },
    recipientsNotified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Capsule', capsuleSchema);
