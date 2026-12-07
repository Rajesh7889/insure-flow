import express from 'express';
import { connectDatabase } from '@org/database';
import {
  authRouter,
  errorHandler,
  formDefinitionRouter,
  insuranceProductRouter,
  workflowDefinitionRouter,
  claimRouter,
  claimDocumentRouter,
  notificationRouter,
  dashboardRouter,
  userRouter,
  organizationRouter,
} from '@org/services';

const app = express();

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'InsureFlow API is running' });
});

app.use('/api/auth', authRouter.default);
app.use('/api/insurance-products', insuranceProductRouter.default);
app.use('/api/form-definitions', formDefinitionRouter.default);
app.use('/api/workflow-definitions', workflowDefinitionRouter.default);
app.use('/api/claims', claimRouter.default);
app.use('/api/claims', claimDocumentRouter.default);
app.use('/api/notifications', notificationRouter.default);
app.use('/api/dashboard', dashboardRouter.default);
app.use('/api/organizations', organizationRouter.default);
app.use('/api/users', userRouter.default);
app.use(errorHandler);

async function bootstrap() {
  await connectDatabase();

  const port = process.env.PORT ?? 3333;

  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

bootstrap();
