import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createCategory, deleteCategory, getCategories, updateCategory } from '../controllers/categoryController.js';
const router = Router();
router.use(protect);
router.route('/').get(getCategories).post(createCategory);
router.route('/:id').put(updateCategory).delete(deleteCategory);
export default router;
