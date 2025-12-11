import cors from 'cors';
import express from 'express';
import fs from 'fs';
import next from 'next';
import path from 'path';

import { createApiRouter } from './api';

const dev = process.env.NODE_ENV !== 'production';
const port = Number(process.env.PORT ?? 3000);

async function main() {
  const app = next({ dev, port });
  const handle = app.getRequestHandler();

  await app.prepare();

  const server = express();

  server.use(cors());
  server.use(express.json({ limit: '2mb' }));
  server.use(express.urlencoded({ extended: true }));

  const uploadsDir = path.join(process.cwd(), 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });

  server.use('/uploads', express.static(uploadsDir));
  server.use('/api', createApiRouter({ uploadsDir }));

  server.all('*', (req, res) => handle(req, res));

  server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${port}`);
  });
}

void main();
