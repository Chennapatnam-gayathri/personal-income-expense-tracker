import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createGoal, deleteGoal, getGoals, updateGoal } from '../controllers/savingsController.js';
const router = Router();
router.use(protect);
router.route('/').get(getGoals).post(createGoal);
router.route('/:id').put(updateGoal).delete(deleteGoal);
export default router;
