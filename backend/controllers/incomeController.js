import Income from '../models/Income.js';

function buildFilter(req) {
  const filter = { userId: req.user._id };
  if (req.query.source) filter.source = req.query.source;
  if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
  if (req.query.month && req.query.year) filter.date = { $gte: new Date(+req.query.year, +req.query.month - 1, 1), $lt: new Date(+req.query.year, +req.query.month, 1) };
  else if (req.query.year) filter.date = { $gte: new Date(+req.query.year, 0, 1), $lt: new Date(+req.query.year + 1, 0, 1) };
  else if (req.query.startDate && req.query.endDate) filter.date = { $gte: new Date(req.query.startDate), $lte: new Date(req.query.endDate) };
  return filter;
}

export async function createIncome(req, res, next) { try { const record = await Income.create({ ...req.body, userId: req.user._id }); res.status(201).json({ success: true, data: record }); } catch (e) { next(e); } }
export async function getIncome(req, res, next) { try { const page = Math.max(+req.query.page || 1, 1); const limit = Math.min(+req.query.limit || 50, 100); const filter = buildFilter(req); const [data, total] = await Promise.all([Income.find(filter).sort({ date: -1, createdAt: -1 }).skip((page - 1) * limit).limit(limit), Income.countDocuments(filter)]); res.json({ success: true, data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } }); } catch (e) { next(e); } }
export async function getOneIncome(req, res, next) { try { const record = await Income.findOne({ _id: req.params.id, userId: req.user._id }); if (!record) return res.status(404).json({ success: false, message: 'Income not found' }); res.json({ success: true, data: record }); } catch (e) { next(e); } }
export async function updateIncome(req, res, next) { try { const record = await Income.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, req.body, { new: true, runValidators: true }); if (!record) return res.status(404).json({ success: false, message: 'Income not found' }); res.json({ success: true, data: record }); } catch (e) { next(e); } }
export async function deleteIncome(req, res, next) { try { const record = await Income.findOneAndDelete({ _id: req.params.id, userId: req.user._id }); if (!record) return res.status(404).json({ success: false, message: 'Income not found' }); res.json({ success: true, message: 'Income deleted' }); } catch (e) { next(e); } }
