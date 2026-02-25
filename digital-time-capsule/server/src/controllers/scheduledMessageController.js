import ScheduledMessage from '../models/ScheduledMessage.js';

export const createScheduledMessage = async (req, res) => {
  const { message, deliveryDate } = req.body;
  if (!message || !deliveryDate) return res.status(400).json({ message: 'message and deliveryDate are required' });

  const date = new Date(deliveryDate);
  if (date <= new Date()) return res.status(400).json({ message: 'deliveryDate must be in the future' });

  const scheduled = await ScheduledMessage.create({
    userId: req.user._id,
    message,
    deliveryDate: date,
    delivered: false
  });

  res.status(201).json({ scheduled });
};

export const getScheduledMessages = async (req, res) => {
  const messages = await ScheduledMessage.find({ userId: req.user._id }).sort({ deliveryDate: 1 });
  res.json({ messages });
};
