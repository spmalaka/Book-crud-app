import { Request, Response } from 'express';
import Book from '../models/Book.js';
import type { 
  CreateBookRequest, 
  UpdateBookRequest, 
  BookResponse, 
  PaginationParams,
  PaginatedResponse,
  BookDocument,
  AuthRequest
} from '../types/index.js';

const mapBookToResponse = (book: BookDocument): BookResponse => {
  const response: BookResponse = {
    _id: book._id.toString(),
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    publishedYear: book.publishedYear,
    available: book.available,
    createdAt: book.createdAt.toISOString(),
    updatedAt: book.updatedAt.toISOString()
  };
  
  if (book.description) {
    response.description = book.description;
  }
  
  return response;
};

export const getAllBooks = async (req: Request<{}, {}, {}, PaginationParams>, res: Response) => {
  try {

    const page = parseInt(req.query.page as any) || 1;
    const limit = parseInt(req.query.limit as any) || 10;
    const search = req.query.search || '';
    const filter = req.query.filter || '';
    const skip = (page - 1) * limit;

    console.log('Filter parameter:', filter);

    const searchFilter = search ? {
      $or: [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { isbn: { $regex: search, $options: 'i' } }
      ]
    } : {};

    // availability filter
    let availabilityFilter = {};
    if (filter === 'available') {
      availabilityFilter = { available: true };
    } else if (filter === 'unavailable') {
      availabilityFilter = { available: false };
    }

    // Combine both filters
    const finalFilter = {
      ...searchFilter,
      ...availabilityFilter
    };
    console.log('Final filter:', JSON.stringify(finalFilter)); 

    const [books, totalItems] = await Promise.all([
      Book.find(finalFilter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      Book.countDocuments(finalFilter)
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    const response: PaginatedResponse<BookResponse> = {
      data: books.map(book => mapBookToResponse(book)),
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};

export const getBookById = async (req: Request, res: Response) => {
  try {
    const book = await Book.findById(req.params.id).exec();
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const response: BookResponse = mapBookToResponse(book);
    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};

export const createBook = async (req: AuthRequest<{}, {}, CreateBookRequest>, res: Response) => {
  try {
    const { title, author, isbn, publishedYear, available, description } = req.body;
    const existingBook = await Book.findOne({ isbn }).exec();
    
    if (existingBook) {
      return res.status(400).json({ message: 'Book with this ISBN already exists' });
    }

    const book = new Book({
      ...req.body,
      title,
      author,
      isbn,
      publishedYear,
      available: available !== undefined ? available : true,
      description: description || undefined,
      addedBy: req.user?.userId,      // Add this line
      lastUpdatedBy: req.user?.userId
    });

    await book.save();

    const response: BookResponse = mapBookToResponse(book);
    res.status(201).json(response);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err: any) => err.message);
      return res.status(400).json({ message: 'Validation error', errors });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateBook = async (req: AuthRequest<{ id: string }, {}, UpdateBookRequest>, res: Response) => {
  try {
    const { title, author, isbn, publishedYear, available, description } = req.body;

    if (isbn) {
      const existingBook = await Book.findOne({ isbn, _id: { $ne: req.params.id } }).exec();
      if (existingBook) {
        return res.status(400).json({ message: 'Another book with this ISBN already exists' });
      }
    }

    const updateData: any = { title, author, isbn, publishedYear, available };
    if (description !== undefined) {
      updateData.description = description || undefined;
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      //updateData,
      {...req.body, lastUpdatedBy: req.user?.userId},
      { new: true, runValidators: true,}
    ).exec();

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const response: BookResponse = mapBookToResponse(book);
    res.json(response);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err: any) => err.message);
      return res.status(400).json({ message: 'Validation error', errors });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteBook = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const book = await Book.findByIdAndDelete(id).exec();
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};