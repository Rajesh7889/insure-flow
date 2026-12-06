import type { NextFunction, Request, Response } from 'express';
import { ForbiddenError, UnauthorizedError } from '@org/services';

export const requireRoles =
  (...roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new UnauthorizedError());
      return;
    }

    if (!roles.includes(req.user.role)) {
      next(new ForbiddenError(`Role ${req.user.role} cannot perform this action`));
      return;
    }

    next();
  };
