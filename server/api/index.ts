import express from 'express';
import { createListingsRouter } from './listings';

export function createApiRouter({ uploadsDir }: { uploadsDir: string }) {
  const router = express.Router();

  router.use(createListingsRouter({ uploadsDir }));

  return router;
}
