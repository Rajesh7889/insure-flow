import { Types } from 'mongoose';
import { NotificationModel } from '@org/database';
import type { TNotificationType } from '@org/validations';

export type TCreateNotificationInput = {
  organizationId: string;
  recipientId: string;
  type: TNotificationType;
  title: string;
  message: string;
  entityType: 'CLAIM' | 'DOCUMENT';
  entityId: string;
};

export class NotificationService {
  async createNotification(input: TCreateNotificationInput): Promise<void> {
    await NotificationModel.create({
      organizationId: new Types.ObjectId(input.organizationId),
      recipientId: new Types.ObjectId(input.recipientId),
      type: input.type,
      title: input.title,
      message: input.message,
      entityType: input.entityType,
      entityId: new Types.ObjectId(input.entityId),
    });
  }

  async listNotifications(
    organizationId: string,
    recipientId: string,
    filters: {
      isRead?: boolean;
      page: number;
      limit: number;
    },
  ) {
    const query: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
      recipientId: new Types.ObjectId(recipientId),
    };

    if (filters.isRead !== undefined) {
      query.isRead = filters.isRead;
    }

    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;
    const skip = (page - 1) * limit;

    const [notifications, total] = await Promise.all([
      NotificationModel.find(query)
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit)
        .lean(),
      NotificationModel.countDocuments(query),
    ]);

    return {
      notifications,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async markNotificationAsRead(
    organizationId: string,
    recipientId: string,
    notificationId: string,
  ): Promise<void> {
    await NotificationModel.updateOne(
      {
        _id: new Types.ObjectId(notificationId),
        organizationId: new Types.ObjectId(organizationId),
        recipientId: new Types.ObjectId(recipientId),
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      },
    );
  }
}
