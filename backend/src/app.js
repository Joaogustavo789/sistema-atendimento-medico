import express from 'express';
import cors from 'cors';
import pool from './config/db.js'
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js'
import appointmentRoutes from './routes/appointment.routes.js';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ data: { status: 'ok' } })
});

app.get('/api/health/db', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ data: { database: 'connected' } })
  } catch (error) {
    console.error('Falha ao verificar conexão com o Banco de Dados:', error);
    res.status(503).json({ error: 'Banco de Dados indisponível' })
  }
})

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/consultas', appointmentRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada'})
})

app.use(errorMiddleware)

export default app;
