import Expense from '../models/Expense.js';
import Income from '../models/Income.js';

export async function getTransactions(req, res, next) {
  try {
    const userId = req.user._id;
    const filter = { userId };
    if (req.query.month && req.query.year) filter.date = { $gte: new Date(+req.query.year, +req.query.month - 1, 1), $lt: new Date(+req.query.year, +req.query.month, 1) };
    else if (req.query.year) filter.date = { $gte: new Date(+req.query.year, 0, 1), $lt: new Date(+req.query.year + 1, 0, 1) };

    const [expenses, incomes] = await Promise.all([req.query.type === 'income' ? [] : Expense.find(filter).sort({ date: -1 }), req.query.type === 'expense' ? [] : Income.find(filter).sort({ date: -1 })]);
    const transactions = [
      ...expenses.map((item) => ({ id: item._id, title: item.title, type: 'expense', category: item.category, amount: item.amount, date: item.date, description: item.description })),
      ...incomes.map((item) => ({ id: item._id, title: item.title, type: 'income', category: item.source, amount: item.amount, date: item.date, description: item.description }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    const search = req.query.search?.trim().toLowerCase();
    const filtered = search ? transactions.filter((item) => [item.title, item.category, item.description].some((value) => String(value || '').toLowerCase().includes(search))) : transactions;
    const page = Math.max(+req.query.page || 1, 1);
    const limit = Math.min(+req.query.limit || 20, 100);
    const total = filtered.length;
    res.json({ success: true, data: filtered.slice((page - 1) * limit, page * limit), pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (e) { next(e); }
}
