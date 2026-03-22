import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  image: {
    fileName: string;
    originalName: string;
  };
  category: string;
  description?: string;
  price?: number | null;
}

const productSchema = new Schema<IProduct>({
  title: {
    type: String,
    required: [true, 'Поле "title" обязательно для заполнения'],
    unique: true,
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
  },
  image: {
    fileName: {
      type: String,
      required: [true, 'Поле "fileName" обязательно для заполнения'],
    },
    originalName: {
      type: String,
      required: [true, 'Поле "originalName" обязательно для заполнения'],
    },
  },
  category: {
    type: String,
    required: [true, 'Поле "category" обязательно для заполнения'],
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null,
  },
});

export default mongoose.model<IProduct>('product', productSchema);
