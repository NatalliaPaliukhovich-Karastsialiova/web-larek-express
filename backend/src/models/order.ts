import mongoose, { Schema, Document } from 'mongoose';
import validator from 'validator';

export interface IOrder extends Document {
  payment: 'card' | 'online';
  email: string;
  phone: string;
  address: string;
  total: number;
  items: string[];
}

const orderSchema = new Schema<IOrder>({
  payment: {
    type: String,
    required: [true, 'Поле "payment" обязательно для заполнения'],
    enum: {
      values: ['card', 'online'],
      message: 'Некорректный способ оплаты. Допустимы: card, online',
    },
  },
  email: {
    type: String,
    required: [true, 'Поле "email" обязательно для заполнения'],
    validate: {
      validator: (v: string) => validator.isEmail(v),
      message: 'Некорректный формат email',
    },
  },
  phone: {
    type: String,
    required: [true, 'Поле "phone" обязательно для заполнения'],
  },
  address: {
    type: String,
    required: [true, 'Поле "address" обязательно для заполнения'],
  },
  total: {
    type: Number,
    required: [true, 'Поле "total" обязательно для заполнения'],
  },
  items: {
    type: [String],
    required: [true, 'Поле "items" обязательно для заполнения'],
    validate: {
      validator: (v: string[]) => v.length > 0,
      message: 'Список товаров не может быть пустым',
    },
  },
});

export default orderSchema;
