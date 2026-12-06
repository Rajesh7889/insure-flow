import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';

const authService = new AuthService();

export async function register(req: Request, res: Response): Promise<void> {
  const result = await authService.register(req.body);

  res.status(201).json({
    success: true,
    message: 'Organization and admin created successfully',
    data: result,
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const result = await authService.login(req.body);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result,
  });
}

export async function getProfile(req: Request, res: Response): Promise<void> {
  const user = await authService.getProfile(req.user!.id);

  res.status(200).json({
    success: true,
    message: 'Profile fetched successfully',
    data: user,
  });
}
