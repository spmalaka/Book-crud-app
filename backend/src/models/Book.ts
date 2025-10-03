import mongoose, { Schema, HydratedDocument } from 'mongoose';
export interface IBook {
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  available: boolean;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BookDocument = HydratedDocument<IBook>;

const BookSchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true,
    maxlength: [100, 'Author name cannot be more than 100 characters']
  },
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true,
    match: [/^(?:\d{10}|\d{13}|(?:\d{3}-)?\d{1,5}-\d{1,7}-\d{1,7}-\d{1,3})$/, 'Please provide a valid ISBN (10 or 13 digits with optional dashes)']
  },
  publishedYear: {
    type: Number,
    required: [true, 'Published year is required'],
    min: [1000, 'Published year must be at least 1000'],
    max: [new Date().getFullYear(), 'Published year cannot be in the future']
  },
  available: {
    type: Boolean,
    default: true
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  addedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    lastUpdatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    }
  },  {
  timestamps: true
});

export default mongoose.model<IBook>('Book', BookSchema);