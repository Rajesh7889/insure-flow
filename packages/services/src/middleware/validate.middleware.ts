import type { NextFunction, Request, Response } from 'express';
import type { ZodType } from 'zod';
import { BadRequestError } from '../common/api-error.js';

export const validate =
  (schema: ZodType, source: 'body' | 'query' | 'params' = 'body') =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      next(
        new BadRequestError('Request validation failed', {
          issues: result.error.issues,
        }),
      );

      return;
    }

    if (source === 'body') {
      req.body = result.data;
    } else if (source === 'params') {
      Object.assign(req.params, result.data);
    } else {
      Object.assign(req.query, result.data);
    }

    next();
  };
