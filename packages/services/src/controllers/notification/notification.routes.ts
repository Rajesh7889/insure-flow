import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { listNotifications, markNotificationAsRead } from './notification.controller.js';

const notificationRouter = Router();

notificationRouter.use(authenticate);

notificationRouter.get('/', listNotifications);

notificationRouter.patch('/:id/read', markNotificationAsRead);

export default notificationRouter;
