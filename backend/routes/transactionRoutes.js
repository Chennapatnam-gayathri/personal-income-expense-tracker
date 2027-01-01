import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getTransactions } from '../controllers/transactionController.js';
const router = Router();
router.use(protect);
router.get('/', getTransactions);
export default router;
