import multer from 'multer';
import type { Request } from 'express';
import { ApiError } from '../common/api-error.js';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, 'uploads/claim-documents');
  },
  filename: (_req, file, callback) => {
    const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;

    const extension = file.originalname.includes('.')
      ? file.originalname.substring(file.originalname.lastIndexOf('.'))
      : '';

    callback(null, `${uniqueSuffix}${extension}`);
  },
});

const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  callback: multer.FileFilterCallback,
): void => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    callback(new ApiError(400, 'Only JPEG, PNG, WEBP, and PDF files are allowed'));

    return;
  }

  callback(null, true);
};

export const uploadClaimDocument = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
  },
}).single('document');
