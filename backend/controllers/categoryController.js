import Category from '../models/Category.js';

const expenseDefaults = ['Groceries','House Rent','Electricity Bill','Water Bill','Transportation','Food and Restaurants','Shopping','Medical','Education','Entertainment','Internet and Mobile Recharge','Travel','Other Expenses'];
const incomeDefaults = ['Monthly Salary','Freelancing','Business Income','Part-time Income','Other Income'];

export async function getCategories(req, res, next) {
  try {
    const custom = await Category.find({ userId: req.user._id }).sort({ type: 1, name: 1 });
    const customNames = new Set(custom.map((item) => `${item.type}:${item.name.toLowerCase()}`));
    const data = [
      ...expenseDefaults.filter((name) => !customNames.has(`expense:${name.toLowerCase()}`)).map((name) => ({ id: `default-expense-${name}`, name, type: 'expense', default: true })),
      ...incomeDefaults.filter((name) => !customNames.has(`income:${name.toLowerCase()}`)).map((name) => ({ id: `default-income-${name}`, name, type: 'income', default: true }))
    ].concat(custom);
    res.json({ success: true, data });
  } catch (e) { next(e); }
}
export async function createCategory(req, res, next) { try { const { name, type } = req.body; if (!name?.trim() || !['expense','income'].includes(type)) return res.status(400).json({ success: false, message: 'Valid name and category type are required' }); const defaults = type === 'expense' ? expenseDefaults : incomeDefaults; if (defaults.some((item) => item.toLowerCase() === name.trim().toLowerCase())) return res.status(409).json({ success: false, message: 'That category already exists by default' }); const record = await Category.create({ name: name.trim(), type, userId: req.user._id }); res.status(201).json({ success: true, data: record }); } catch (e) { next(e); } }
export async function updateCategory(req, res, next) { try { const record = await Category.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true, runValidators: true }); if (!record) return res.status(404).json({ success: false, message: 'Category not found' }); res.json({ success: true, data: record }); } catch (e) { next(e); } }
export async function deleteCategory(req, res, next) { try { const record = await Category.findOneAndDelete({ _id: req.params.id, userId: req.user._id }); if (!record) return res.status(404).json({ success: false, message: 'Category not found' }); res.json({ success: true, message: 'Category deleted' }); } catch (e) { next(e); } }
