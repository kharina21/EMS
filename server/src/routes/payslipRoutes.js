import { Router } from 'express';
import { protect, protectAdmin } from '../middlewares/auth.js';
import { getPayslips, getPayslipById, createPayslip } from '../controllers/payslipController.js';
const router = Router();
router.use(protect);
router.get('/', getPayslips);
router.get('/:id', getPayslipById);
router.post('/', protectAdmin, createPayslip);

export default router;
