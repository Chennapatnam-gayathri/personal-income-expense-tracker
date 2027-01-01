import Expense from '../models/Expense.js';
import Income from '../models/Income.js';

function period(month, year) {
  const y = +year;
  if (month) return { $gte: new Date(y, +month - 1, 1), $lt: new Date(y, +month, 1) };
  return { $gte: new Date(y, 0, 1), $lt: new Date(y + 1, 0, 1) };
}

export async function monthlyReport(req, res, next) {
  try {
    const year = req.query.year ? +req.query.year : new Date().getFullYear();
    const month = req.query.month ? +req.query.month : new Date().getMonth() + 1;
    const filter = { userId: req.user._id, date: period(month, year) };
    const [expenses, incomes] = await Promise.all([Expense.find(filter), Income.find(filter)]);
    const expenseTotal = expenses.reduce((sum, item) => sum + item.amount, 0);
    const incomeTotal = incomes.reduce((sum, item) => sum + item.amount, 0);
    const categories = expenses.reduce((map, item) => map.set(item.category, (map.get(item.category) || 0) + item.amount), new Map());
    res.json({ success: true, data: { month, year, income: incomeTotal, expenses: expenseTotal, savings: incomeTotal - expenseTotal, categoryBreakdown: [...categories].map(([name, amount]) => ({ name, amount })).sort((a,b) => b.amount-a.amount) } });
  } catch (e) { next(e); }
}

export async function yearlyReport(req, res, next) {
  try {
    const year = req.query.year ? +req.query.year : new Date().getFullYear();
    const filter = { userId: req.user._id, date: period(null, year) };
    const [expenses, incomes] = await Promise.all([Expense.find(filter), Income.find(filter)]);
    const months = Array.from({ length: 12 }, (_, index) => ({ month: index + 1, income: 0, expenses: 0, savings: 0 }));
    incomes.forEach((item) => { months[item.date.getMonth()].income += item.amount; });
    const categories = {};
    expenses.forEach((item) => { const index = item.date.getMonth(); months[index].expenses += item.amount; categories[item.category] = (categories[item.category] || 0) + item.amount; });
    months.forEach((item) => { item.savings = item.income - item.expenses; });
    const incomeTotal = incomes.reduce((sum, item) => sum + item.amount, 0);
    const expenseTotal = expenses.reduce((sum, item) => sum + item.amount, 0);
    const highestMonth = months.reduce((best, item) => item.expenses > best.expenses ? item : best, months[0]);
    const categoryRows = Object.entries(categories).map(([name, amount]) => ({ name, amount })).sort((a,b) => b.amount-a.amount);
    res.json({ success: true, data: { year, income: incomeTotal, expenses: expenseTotal, savings: incomeTotal-expenseTotal, months, highestSpendingMonth: highestMonth.expenses ? highestMonth.month : null, highestSpendingCategory: categoryRows[0] || null, categoryBreakdown: categoryRows } });
  } catch (e) { next(e); }
}
