import { Router } from 'express';
import productRouter from './product';
import orderRouter from './order';
import NotFoundError from '../errors/not-found-error';

const indexRouter = Router();

indexRouter.use('/product', productRouter);
indexRouter.use('/order', orderRouter);

indexRouter.use((_req, _res, next) => {
  next(new NotFoundError('Маршрут не найден'));
});

export default indexRouter;
