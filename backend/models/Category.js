import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true },
  type: { type: String, enum: ['expense', 'income'], required: true }
}, { timestamps: true });

categorySchema.index({ userId: 1, type: 1, name: 1 }, { unique: true });
export default mongoose.model('Category', categorySchema);
