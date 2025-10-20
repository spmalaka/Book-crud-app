import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || '024b8742b3725ee51c5231fa5536020ba37bcb088d8540387bdfe9ba8130b42d2ad9ad88c';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export interface TokenPayload {
  userId: string;
  email: string;
  role: 'admin' | 'user';
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  }as jwt.SignOptions);
};

export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
};