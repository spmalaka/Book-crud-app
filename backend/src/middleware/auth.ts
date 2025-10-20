import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.js';
import { AuthRequest } from '../types/index.js';


export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    //const token = req.header('Authorization')?.replace('Bearer ', '');
    const token = req.signedCookies?.auth_token || req.cookies?.auth_token || req.header('Authorization')?.replace('Bearer ', '');


    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

/*export interface AuthRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (!req.session.userId) {
    res.status(401).json({ message: 'Authentication required' });
    return;
  }

  // Attach user to request
  req.user = req.session.user;
  next();
};

export const optionalAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (req.session.userId) {
    req.user = req.session.user;
  }
  next();
};*/