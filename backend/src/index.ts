import express from 'express';
import passport from 'passport';
import session from 'cookie-session';
import cors from 'cors';
import './config/passport'; 
import authRoutes from './routes/auth.routes';
import dotenv from 'dotenv';
import contentRoutes from './routes/content.routes.js';
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

app.use(session({
  name: 'session',
  keys: [process.env.SESSION_SECRET!],
  maxAge: 24 * 60 * 60 * 1000
}));

app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRoutes);
app.use('/api/v1', contentRoutes);
app.use('/api/v1', authRoutes);

app.listen(5000, () => console.log('Backend jalan di port 5000'));