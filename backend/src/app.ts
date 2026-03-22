import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import 'dotenv/config';
import indexRouter from './routes/index';
import errorHandler from './middlewares/error-handler';
import { errors } from 'celebrate';
import { requestLogger, errorLogger } from './middlewares/logger';
import { PORT, DB_ADDRESS } from './config';

const app = express();
app.use(cors()); 
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(requestLogger);

mongoose.connect(DB_ADDRESS);

app.use('/', indexRouter);

app.get('/', (_req, res) => {
  res.send('Сервер работает');
});

app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
