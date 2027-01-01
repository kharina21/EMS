import express from 'express';
import { clockIn, getAttendance } from '../controllers/attendanceController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);
router.post('/', clockIn);
router.get('/', getAttendance);
export default router;
