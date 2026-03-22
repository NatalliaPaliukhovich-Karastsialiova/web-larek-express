import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import mongoose from 'mongoose';
import Product from '../models/product';
import orderSchema from '../models/order';
import BadRequestError from '../errors/bad-request-error';

const OrderValidator = mongoose.model('OrderValidator', orderSchema);

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderForValidation = new OrderValidator(req.body);
    const validationError = orderForValidation.validateSync();

    if (validationError) {
      const firstError = Object.values(validationError.errors)[0].message;
      return next(new BadRequestError(firstError));
    }

    const { total, items } = req.body;

    const products = await Product.find({ _id: { $in: items } });

    if (products.length !== items.length) {
      const foundIds = products.map((p) => p._id.toString());
      const missingId = items.find((id: string) => !foundIds.includes(id));
      return next(new BadRequestError(`Товар с id ${missingId} не найден`));
    }

    let calculatedTotal = 0;
    products.forEach((product) => {
      if (product.price === null || product.price === undefined) {
        return next(new BadRequestError(`Товар с id ${product._id} не продается`));
      }
      calculatedTotal += product.price;
      return null;
    });

    if (calculatedTotal !== total) {
      return next(new BadRequestError('Неверная сумма заказа'));
    }

    return res.status(200).send({
      id: faker.string.uuid(),
      total,
    });
  } catch (error: any) {
    if (error.name === 'CastError') {
      return next(new BadRequestError('Передан невалидный ID товара'));
    }
    return next(error);
  }
};

export default createOrder;
