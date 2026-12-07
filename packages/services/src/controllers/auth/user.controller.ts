import type { Request, Response } from 'express';
import { UserModel } from '@org/database';

export async function listUsers(_req: Request, res: Response): Promise<void> {
  const users = await UserModel.find({})
    .sort({ createdAt: -1 })
    .select('-password -passwordHash')
    .lean();

  res.status(200).json({
    success: true,
    message: 'Users fetched successfully',
    data: {
      items: users,
      total: users.length,
    },
  });
}
