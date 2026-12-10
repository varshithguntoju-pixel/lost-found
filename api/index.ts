import express from 'express';
import cors from 'cors';
import { apiRouter } from '../server/src/routes/api';

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Mount API routes
app.use('/api', apiRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'The Lost & Found Detective Serverless Engine',
    agentsActive: 4,
    platform: 'Vercel Serverless',
    timestamp: new Date().toISOString()
  });
});

export default app;
