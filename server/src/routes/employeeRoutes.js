import express from 'express';
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from '../controllers/employeeController.js';
import { protect, protectAdmin } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);
router.use(protectAdmin);

router.get('/', getEmployees);

router.post('/', createEmployee);

router.put('/:id', updateEmployee);

router.delete('/:id', deleteEmployee);

export default router;
