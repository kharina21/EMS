import express from 'express';
import { protect, protectAdmin } from '../middlewares/auth.js';
import { createLeave, getLeaves, updateLeaveStatus } from '../controllers/leaveController.js';

const router = express.Router();
router.use(protect);

router.get('/', getLeaves);
router.post('/', createLeave);
router.patch('/:id', protectAdmin, updateLeaveStatus);

export default router;
