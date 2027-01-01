import Expense from '../models/Expense.js';

function buildFilter(req) {
  const filter = { userId: req.user._id };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
  if (req.query.month && req.query.year) {
    filter.date = { $gte: new Date(+req.query.year, +req.query.month - 1, 1), $lt: new Date(+req.query.year, +req.query.month, 1) };
  } else if (req.query.year) {
    filter.date = { $gte: new Date(+req.query.year, 0, 1), $lt: new Date(+req.query.year + 1, 0, 1) };
  } else if (req.query.startDate && req.query.endDate) {
    filter.date = { $gte: new Date(req.query.startDate), $lte: new Date(req.query.endDate) };
  }
  return filter;
}

export async function createExpense(req, res, next) { try { const record = await Expense.create({ ...req.body, userId: req.user._id }); res.status(201).json({ success: true, data: record }); } catch (e) { next(e); } }
export async function getExpenses(req, res, next) { try { const page = Math.max(+req.query.page || 1, 1); const limit = Math.min(+req.query.limit || 50, 100); const filter = buildFilter(req); const [data, total] = await Promise.all([Expense.find(filter).sort({ date: -1, createdAt: -1 }).skip((page - 1) * limit).limit(limit), Expense.countDocuments(filter)]); res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } }); } catch (e) { next(e); } }
export async function getExpense(req, res, next) { try { const record = await Expense.findOne({ _id: req.params.id, userId: req.user._id }); if (!record) return res.status(404).json({ success: false, message: 'Expense not found' }); res.json({ success: true, data: record }); } catch (e) { next(e); } }
export async function updateExpense(req, res, next) { try { const record = await Expense.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true, runValidators: true }); if (!record) return res.status(404).json({ success: false, message: 'Expense not found' }); res.json({ success: true, data: record }); } catch (e) { next(e); } }
export async function deleteExpense(req, res, next) { try { const record = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user._id }); if (!record) return res.status(404).json({ success: false, message: 'Expense not found' }); res.json({ success: true, message: 'Expense deleted' }); } catch (e) { next(e); } }
