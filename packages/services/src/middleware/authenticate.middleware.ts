import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { UserModel } from '@org/database';
import { UnauthorizedError } from '../common/api-error.js';

export type TAuthenticatedUser = {
  id: string;
  organizationId: string;
  email: string;
  role: string;
};

declare module 'express-serve-static-core' {
  interface Request {
    user?: TAuthenticatedUser;
  }
}

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedError('Access token is required');
    }

    const token = authHeader.slice(7);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT_SECRET is not configured');
    }

    const decoded = jwt.verify(token, secret) as {
      sub: string;
      organizationId: string;
      email: string;
      role: string;
    };

    const user = await UserModel.findById(decoded.sub).lean();

    if (!user || user.status !== 'ACTIVE') {
      throw new UnauthorizedError('User is inactive or does not exist');
    }

    req.user = {
      id: user._id.toString(),
      organizationId: user.organizationId.toString(),
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    next(error);
  }
};
