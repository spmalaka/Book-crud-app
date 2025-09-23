export interface Book {
  _id?: string; // ObjectId as string
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  available: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}