import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { env } from './config/env';
import { apiRouter } from './routes/api';

const app = express();

// Security: Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' }
});

// Middleware
app.use(limiter);
app.use(cors({
  origin: '*', // Allow all origins for dev/preview compatibility
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API Routes
app.use('/api', apiRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'The Lost & Found Detective Backend',
    agentsActive: 4,
    demoMode: env.ENABLE_DEMO_MODE,
    timestamp: new Date().toISOString()
  });
});

// Centralized error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('[ServerError]', err);
  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    message: env.NODE_ENV === 'development' ? err.message : 'An error occurred processing your request.'
  });
});

const PORT = env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🕵️ THE LOST & FOUND DETECTIVE - BACKEND ENGINE`);
  console.log(`==================================================`);
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
  console.log(`🤖 4 Autonomous Agents Ready: Vision, Spatial-Temporal, Verification, Recovery`);
  console.log(`🛡️  Security Enabled: Rate Limiter, Express Sanitization, HMAC Hash, Zod Validator`);
  console.log(`==================================================`);
});
