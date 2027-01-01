import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createExpense, deleteExpense, getExpense, getExpenses, updateExpense } from '../controllers/expenseController.js';
const router = Router();
router.use(protect);
router.route('/').get(getExpenses).post(createExpense);
router.route('/:id').get(getExpense).put(updateExpense).delete(deleteExpense);
export default router;
