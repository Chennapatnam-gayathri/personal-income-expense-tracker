import Expense from '../models/Expense.js';
import Income from '../models/Income.js';

export async function getDashboard(req, res, next) {
  try {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const userId = req.user._id;
    const [expenses, incomes, monthExpenses, monthIncomes, recentExpenses, recentIncome] = await Promise.all([
      Expense.find({ userId }), Income.find({ userId }),
      Expense.find({ userId, date: { $gte: monthStart, $lt: monthEnd } }),
      Income.find({ userId, date: { $gte: monthStart, $lt: monthEnd } }),
      Expense.find({ userId }).sort({ date: -1 }).limit(5),
      Income.find({ userId }).sort({ date: -1 }).limit(5)
    ]);
    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const currentMonthIncome = monthIncomes.reduce((sum, item) => sum + item.amount, 0);
    const currentMonthExpenses = monthExpenses.reduce((sum, item) => sum + item.amount, 0);

    const monthly = Array.from({ length: 12 }, (_, index) => ({ month: index + 1, income: 0, expenses: 0, savings: 0 }));
    incomes.filter((item) => item.date.getFullYear() === now.getFullYear()).forEach((item) => { monthly[item.date.getMonth()].income += item.amount; });
    const categories = {};
    expenses.filter((item) => item.date.getFullYear() === now.getFullYear()).forEach((item) => { monthly[item.date.getMonth()].expenses += item.amount; categories[item.category] = (categories[item.category] || 0) + item.amount; });
    monthly.forEach((item) => { item.savings = item.income - item.expenses; });

    const recent = [
      ...recentExpenses.map((item) => ({ id: item._id, title: item.title, type: 'expense', category: item.category, amount: item.amount, date: item.date })),
      ...recentIncome.map((item) => ({ id: item._id, title: item.title, type: 'income', category: item.source, amount: item.amount, date: item.date }))
    ].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

    res.json({ success: true, data: { totalIncome, totalExpenses, totalSavings: totalIncome-totalExpenses, currentMonthIncome, currentMonthExpenses, currentMonthSavings: currentMonthIncome-currentMonthExpenses, monthly, categoryBreakdown: Object.entries(categories).map(([name, amount]) => ({ name, amount })).sort((a,b) => b.amount-a.amount), recentTransactions: recent } });
  } catch (e) { next(e); }
}
