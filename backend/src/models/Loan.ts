import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ILoan extends Document {
  _id: Types.ObjectId;
  book: Types.ObjectId;
  borrower: Types.ObjectId;
  borrowedAt: Date;
  dueAt: Date;
  returnedAt?: Date | null;
  status: 'borrowed' | 'returned' | 'overdue';
}

const LoanSchema: Schema = new Schema({
  book: { type: Schema.Types.ObjectId, ref: 'Book', required: true, index: true },
  borrower: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  borrowedAt: { type: Date, default: () => new Date(), required: true },
  dueAt: { type: Date, required: true },
  returnedAt: { type: Date, default: null },
  status: { type: String, enum: ['borrowed', 'returned', 'overdue'], default: 'borrowed', index: true },
}, {
  timestamps: true,
});

export default mongoose.model<ILoan>('Loan', LoanSchema);
