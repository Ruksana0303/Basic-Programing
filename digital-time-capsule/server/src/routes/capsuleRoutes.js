import { Router } from 'express';
import {
  createCapsule,
  generateShareLink,
  getCapsuleById,
  getMyCapsules,
  getSharedCapsule
} from '../controllers/capsuleController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/shared/:token', getSharedCapsule);
router.post('/', protect, upload.array('media', 5), createCapsule);
router.get('/', protect, getMyCapsules);
router.get('/:id', protect, getCapsuleById);
router.post('/:id/share', protect, generateShareLink);

export default router;
