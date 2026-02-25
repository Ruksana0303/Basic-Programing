import cron from 'node-cron';
import Capsule from '../models/Capsule.js';
import ScheduledMessage from '../models/ScheduledMessage.js';
import User from '../models/User.js';
import { sendEmail } from '../utils/email.js';

export const startCronJobs = () => {
  cron.schedule('0 8 * * *', async () => {
    try {
      const now = new Date();
      const in3DaysStart = new Date(now);
      in3DaysStart.setDate(in3DaysStart.getDate() + 3);
      in3DaysStart.setHours(0, 0, 0, 0);
      const in3DaysEnd = new Date(in3DaysStart);
      in3DaysEnd.setHours(23, 59, 59, 999);

      const reminders = await Capsule.find({
        unlockDate: { $gte: in3DaysStart, $lte: in3DaysEnd },
        reminderSent: false
      }).populate('userId');

      for (const capsule of reminders) {
        await sendEmail({
          to: capsule.userId.email,
          subject: 'Your time capsule unlocks in 3 days',
          html: `<p>Your capsule <strong>${capsule.title}</strong> unlocks on ${capsule.unlockDate.toDateString()}.</p>`
        });
        capsule.reminderSent = true;
        await capsule.save();
      }

      const unlocks = await Capsule.find({ unlockDate: { $lte: now }, recipientsNotified: false, recipients: { $exists: true, $ne: [] } });
      for (const capsule of unlocks) {
        for (const recipient of capsule.recipients) {
          await sendEmail({
            to: recipient,
            subject: `Time capsule unlocked: ${capsule.title}`,
            html: `<p>A time capsule has unlocked.</p><p><strong>${capsule.title}</strong></p><p>${capsule.description || ''}</p>`
          });
        }
        capsule.recipientsNotified = true;
        capsule.isLocked = false;
        await capsule.save();
      }

      const pendingMessages = await ScheduledMessage.find({ deliveryDate: { $lte: now }, delivered: false });
      for (const item of pendingMessages) {
        const user = await User.findById(item.userId);
        if (!user) continue;

        await sendEmail({
          to: user.email,
          subject: 'Your scheduled future message',
          html: `<p>${item.message}</p><p>Scheduled for: ${item.deliveryDate.toDateString()}</p>`
        });

        item.delivered = true;
        await item.save();
      }
    } catch (error) {
      console.error('Cron job failure', error);
    }
  });

  console.log('Cron jobs started');
};
