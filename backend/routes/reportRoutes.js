import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { monthlyReport, yearlyReport } from '../controllers/reportController.js';
const router = Router();
router.use(protect);
router.get('/monthly', monthlyReport);
router.get('/yearly', yearlyReport);
export default router;
