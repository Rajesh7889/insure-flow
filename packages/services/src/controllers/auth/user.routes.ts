import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { requireRoles } from '../../middleware/authorize.middleware.js';
import { listUsers } from './user.controller.js';

const userRouter = Router();

userRouter.use(authenticate);

userRouter.get('/', requireRoles('SUPER_ADMIN'), listUsers);

export default userRouter;
