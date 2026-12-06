import { Router } from 'express';
import { loginSchema, registerSchema } from '@org/validations';
import { authenticate } from '../../middleware/authenticate.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { getProfile, login, register } from './auth.controller.js';

const authRouter = Router();

authRouter.post('/register', validate(registerSchema, 'body'), register);

authRouter.post('/login', validate(loginSchema, 'body'), login);

authRouter.get('/me', authenticate, getProfile);

export default authRouter;
