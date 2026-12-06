import express from 'express';
import { connectDatabase } from '@org/database';

const app = express();

app.use(express.json());

async function bootstrap() {
  await connectDatabase();

  app.listen(3333, () => {
    console.log('Backend running on http://localhost:3333');
  });
}

bootstrap();
