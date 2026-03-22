import { Request, Response, NextFunction } from 'express';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';
import NotFoundError from '../errors/not-found-error';

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await Product.find({});
    const total = await Product.countDocuments();
    res.send({
      items: products,
      total,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).send(product);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      next(new BadRequestError('Ошибка валидации данных при создании товара'));
    } else if (error.code === 11000) {
      next(new ConflictError('Товар с таким названием уже существует'));
    } else {
      next(error);
    }
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.productId, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      throw new NotFoundError('Нет товара по заданному id');
    }
    res.send(product);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      next(new BadRequestError('Ошибка валидации данных при обновлении товара'));
    } else if (error.code === 11000) {
      next(new ConflictError('Товар с таким названием уже существует'));
    } else {
      next(error);
    }
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.productId);
    if (!product) {
      throw new NotFoundError('Нет товара по заданному id');
    }
    res.send(product);
  } catch (error) {
    next(error);
  }
};
