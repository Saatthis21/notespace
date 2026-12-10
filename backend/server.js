import express from 'express';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

import pool from './config/database.js';
import noteRoutes from './routes/noteRoutes.js';

import {
  notFound,
  errorHandler
} from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Parse JSON request bodies
app.use(express.json());

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'NoteSpace API is running'
  });
});

// Database health check
app.get('/api/health/database', async (req, res) => {
  try {
    await pool.query('SELECT 1');

    res.json({
      success: true,
      message: 'Database connected successfully'
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Database connection failed'
    });
  }
});

// Note REST API routes
app.use('/api/notes', noteRoutes);

// Handle unknown API endpoints
app.use('/api', notFound);

// Serve the Vue production build
const frontendPath = fileURLToPath(
  new URL('../frontend/dist/', import.meta.url)
);

app.use(express.static(frontendPath));

// Global error handler
app.use(errorHandler);

// Start the Express server
app.listen(PORT, () => {
  console.log(`NoteSpace server running on port ${PORT}`);
});