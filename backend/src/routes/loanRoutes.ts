import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/admin.js';
import { borrowBook, returnBook, listMyLoans, listAllLoans } from '../controllers/loanController.js';

const router = Router();

// User endpoints
router.post('/:id/borrow', authenticate, borrowBook);
router.get('/me', authenticate, listMyLoans);

// Admin endpoints
router.get('/', authenticate, requireAdmin, listAllLoans);
router.post('/:loanId/return', authenticate, requireAdmin, returnBook);

export default router;
