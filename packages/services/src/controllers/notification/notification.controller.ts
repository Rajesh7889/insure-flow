import type { Request, Response } from 'express';
import { NotificationService } from './notification.service.js';

const notificationService = new NotificationService();

export async function listNotifications(req: Request, res: Response): Promise<void> {
  const result = await notificationService.listNotifications(
    req.user!.organizationId,
    req.user!.id,
    {
      isRead: req.query.isRead ? req.query.isRead === 'true' : undefined,
      page: Number(req.query.page ?? 1),
      limit: Number(req.query.limit ?? 10),
    },
  );

  res.status(200).json({
    success: true,
    message: 'Notifications fetched successfully',
    data: result.notifications,
    pagination: result.pagination,
  });
}

export async function markNotificationAsRead(req: Request, res: Response): Promise<void> {
  await notificationService.markNotificationAsRead(
    req.user!.organizationId,
    req.user!.id,
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: 'Notification marked as read',
  });
}
