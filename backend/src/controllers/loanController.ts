 import { Response } from 'express';
import Loan from '../models/Loan.js';
import Book from '../models/Book.js';
import { AuthRequest } from '../types/index.js';

export const borrowBook = async (req: AuthRequest<{ id: string }, {}, { days?: number }>, res: Response) => {
  try {
    const { id } = req.params;
    const { days = 14 } = req.body || {};

    const book = await Book.findById(id).exec();
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (!book.available) {
      return res.status(400).json({ message: 'Book is not available' });
    }

    const dueAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    const loan = await Loan.create({
      book: book._id,
      borrower: req.user!.userId,
      borrowedAt: new Date(),
      dueAt,
      status: 'borrowed',
    });

    await Book.findByIdAndUpdate(id, { 
      available: false 
    }, { 
      runValidators: true 
    });

    res.status(201).json({
      message: 'Book borrowed successfully',
      loan,
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const returnBook = async (req: AuthRequest<{ loanId: string }>, res: Response) => {
  try {
    const { loanId } = req.params;
    const loan = await Loan.findById(loanId).exec();
    if (!loan) {
      return res.status(404).json({ message: 'Loan not found' });
    }

    const book = await Book.findById(loan.book).exec();
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    loan.returnedAt = new Date();
    loan.status = 'returned';
    await loan.save();

     await Book.findByIdAndUpdate(
      loan.book,
      { available: true },
      { runValidators: true }
    );

    res.json({ message: 'Book returned successfully', loan });
  } catch (error: any) {
    console.error('Return book error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const listMyLoans = async (req: AuthRequest, res: Response) => {
  try {
    const loans = await Loan.find({ borrower: req.user!.userId })
      .populate('book', 'title author isbn')
      .sort({ borrowedAt: -1 })
      .exec();
    res.json({ loans });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const listAllLoans = async (_req: AuthRequest, res: Response) => {
  try {
    const loans = await Loan.find()
      .populate('book', 'title author isbn')
      .populate('borrower', 'name email')
      .sort({ borrowedAt: -1 })
      .exec();
    res.json({ loans });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};