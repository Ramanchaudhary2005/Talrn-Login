import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
app.use(cors({ origin: '*'}));
app.use(express.json());

const port = process.env.PORT || 5000;

// Connect to MongoDB before registering routes or starting the server
connectDB().catch(() => {
  process.exit(1);
});

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


