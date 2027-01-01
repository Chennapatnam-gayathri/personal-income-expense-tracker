import SavingsGoal from '../models/SavingsGoal.js';
import Expense from '../models/Expense.js';
import Income from '../models/Income.js';

export async function getGoals(req, res, next) {
  try {
    const filter = { userId: req.user._id };
    if (req.query.month) filter.month = +req.query.month;
    if (req.query.year) filter.year = +req.query.year;
    const goals = await SavingsGoal.find(filter).sort({ year: -1, month: -1 });
    res.json({ success: true, data: goals });
  } catch (e) { next(e); }
}
export async function createGoal(req, res, next) {
  try {
    const { targetAmount, month, year } = req.body;
    if (+targetAmount < 0 || +month < 1 || +month > 12 || +year < 2000) return res.status(400).json({ success: false, message: 'Enter a valid target, month and year' });
    const record = await SavingsGoal.findOneAndUpdate({ userId: req.user._id, month: +month, year: +year }, { targetAmount: +targetAmount }, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true });

    const start = new Date(+year, +month - 1, 1);
    const end = new Date(+year, +month, 1);
    const [incomes, expenses] = await Promise.all([Income.find({ userId: req.user._id, date: { $gte: start, $lt: end } }), Expense.find({ userId: req.user._id, date: { $gte: start, $lt: end } })]);
    const income = incomes.reduce((sum, item) => sum + item.amount, 0);
    const expense = expenses.reduce((sum, item) => sum + item.amount, 0);
    const progress = record.targetAmount ? Math.max(0, Math.min(100, ((income - expense) / record.targetAmount) * 100)) : 0;
    res.status(201).json({ success: true, data: { ...record.toObject(), actualSavings: income - expense, progress } });
  } catch (e) { next(e); }
}
export async function updateGoal(req, res, next) { try { const record = await SavingsGoal.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true, runValidators: true }); if (!record) return res.status(404).json({ success: false, message: 'Savings goal not found' }); res.json({ success: true, data: record }); } catch (e) { next(e); } }
export async function deleteGoal(req, res, next) { try { const record = await SavingsGoal.findOneAndDelete({ _id: req.params.id, userId: req.user._id }); if (!record) return res.status(404).json({ success: false, message: 'Savings goal not found' }); res.json({ success: true, message: 'Savings goal deleted' }); } catch (e) { next(e); } }
