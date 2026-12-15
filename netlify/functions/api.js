import { createHandler } from '@netlify/functions';

import compression from 'compression';
import favicon from 'serve-favicon';
import helmet from 'helmet';

import express from 'express';

import './db'; // Database connection
import userRoutes from './routes/userRoutes';
import familyRoutes from './routes/familyRoutes';
import chatRoutes from './routes/chatRoutes';
import aiRoutes from './routes/aiRoutes';

const app = express();

app.use(compression());
app.use(favicon('public/favicon.ico'));
app.use(helmet());
app.use(express.json({ limit: '50mb' }));

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/family', familyRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/ai', aiRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Christian & Okorie Family Hub API' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Export the handler
export const handler = createHandler(app);
