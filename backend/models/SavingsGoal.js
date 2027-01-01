import mongoose from 'mongoose';

const savingsGoalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  targetAmount: { type: Number, required: true, min: [0, 'Target cannot be negative'] },
  month: { type: Number, required: true, min: 1, max: 12 },
  year: { type: Number, required: true, min: 2000 }
}, { timestamps: true });

savingsGoalSchema.index({ userId: 1, month: 1, year: 1 }, { unique: true });
export default mongoose.model('SavingsGoal', savingsGoalSchema);
