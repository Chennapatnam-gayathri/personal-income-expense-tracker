import mongoose from 'mongoose';

const incomeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  source: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: [0.01, 'Amount must be positive'] },
  date: { type: Date, required: true, index: true },
  description: { type: String, trim: true, maxlength: 500, default: '' }
}, { timestamps: true });

incomeSchema.index({ userId: 1, date: -1 });
export default mongoose.model('Income', incomeSchema);
