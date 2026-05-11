import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { connection } from './src/config/database';
import initRoutes from './src/routes';

const app = express();
const PORT = process.env.PORT || 8080;

// ─── Middlewares ─────────────────────────────────────────────────────────────
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Routes ──────────────────────────────────────────────────────────────────
initRoutes(app);

// ─── Bootstrap ───────────────────────────────────────────────────────────────
const startServer = async () => {
  try {
    await connection();
    app.listen(PORT, () => {
      console.log(`🚀 Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
