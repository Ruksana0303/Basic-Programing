import streamifier from 'streamifier';
import Capsule from '../models/Capsule.js';
import cloudinary from '../config/cloudinary.js';
import { makeShareToken } from '../utils/shareToken.js';

const uploadToCloudinary = (fileBuffer, resourceType = 'auto') =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: 'digital-time-capsule', resource_type: resourceType }, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });

export const createCapsule = async (req, res) => {
  const { title, description, message, unlockDate, recipients = [] } = req.body;
  if (!title || !message || !unlockDate) {
    return res.status(400).json({ message: 'title, message and unlockDate are required' });
  }

  const unlock = new Date(unlockDate);
  if (unlock <= new Date()) return res.status(400).json({ message: 'unlockDate must be in the future' });

  const files = req.files || [];
  const media = [];
  for (const file of files) {
    const result = await uploadToCloudinary(file.buffer, file.mimetype.startsWith('video/') ? 'video' : 'image');
    media.push({
      url: result.secure_url,
      type: file.mimetype.startsWith('video/') ? 'video' : 'image',
      publicId: result.public_id
    });
  }

  const capsule = await Capsule.create({
    userId: req.user._id,
    title,
    description,
    message,
    media,
    unlockDate: unlock,
    isLocked: true,
    recipients: Array.isArray(recipients) ? recipients : recipients.split(',').map((r) => r.trim()).filter(Boolean)
  });

  res.status(201).json({ capsule });
};

export const getMyCapsules = async (req, res) => {
  const capsules = await Capsule.find({ userId: req.user._id }).sort({ createdAt: -1 });
  const now = new Date();

  const payload = capsules.map((capsule) => {
    const unlocked = now >= capsule.unlockDate;
    return {
      ...capsule.toObject(),
      isLocked: !unlocked,
      countdownMs: Math.max(capsule.unlockDate.getTime() - now.getTime(), 0)
    };
  });

  res.json({ capsules: payload });
};

export const getCapsuleById = async (req, res) => {
  const capsule = await Capsule.findOne({ _id: req.params.id, userId: req.user._id });
  if (!capsule) return res.status(404).json({ message: 'Capsule not found' });

  const now = new Date();
  const unlocked = now >= capsule.unlockDate;

  if (!unlocked) {
    return res.json({
      capsule: {
        _id: capsule._id,
        title: capsule.title,
        description: capsule.description,
        unlockDate: capsule.unlockDate,
        isLocked: true,
        statusMessage: `This capsule is locked until ${capsule.unlockDate.toDateString()}`
      }
    });
  }

  capsule.isLocked = false;
  await capsule.save();
  return res.json({ capsule: { ...capsule.toObject(), isLocked: false } });
};

export const generateShareLink = async (req, res) => {
  const { expiryDays = 7 } = req.body;
  const capsule = await Capsule.findOne({ _id: req.params.id, userId: req.user._id });
  if (!capsule) return res.status(404).json({ message: 'Capsule not found' });

  if (new Date() < capsule.unlockDate) {
    return res.status(400).json({ message: 'Share link can only be generated after unlock date' });
  }

  capsule.shareToken = makeShareToken();
  capsule.shareExpiry = new Date(Date.now() + Number(expiryDays) * 24 * 60 * 60 * 1000);
  await capsule.save();

  const shareUrl = `${process.env.CLIENT_URL}/shared/${capsule.shareToken}`;
  res.json({ shareUrl, shareExpiry: capsule.shareExpiry });
};

export const getSharedCapsule = async (req, res) => {
  const capsule = await Capsule.findOne({ shareToken: req.params.token });
  if (!capsule) return res.status(404).json({ message: 'Invalid share link' });
  if (!capsule.shareExpiry || new Date() > capsule.shareExpiry) return res.status(410).json({ message: 'Share link expired' });
  if (new Date() < capsule.unlockDate) return res.status(403).json({ message: 'Capsule not unlocked yet' });

  res.json({
    capsule: {
      title: capsule.title,
      description: capsule.description,
      message: capsule.message,
      media: capsule.media,
      unlockDate: capsule.unlockDate
    }
  });
};
