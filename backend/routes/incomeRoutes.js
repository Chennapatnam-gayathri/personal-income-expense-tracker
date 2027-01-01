import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createIncome, deleteIncome, getIncome, getOneIncome, updateIncome } from '../controllers/incomeController.js';
const router = Router();
router.use(protect);
router.route('/').get(getIncome).post(createIncome);
router.route('/:id').get(getOneIncome).put(updateIncome).delete(deleteIncome);
export default router;
