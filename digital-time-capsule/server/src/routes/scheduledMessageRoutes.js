import { Router } from 'express';
import { createScheduledMessage, getScheduledMessages } from '../controllers/scheduledMessageController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', protect, createScheduledMessage);
router.get('/', protect, getScheduledMessages);

export default router;
