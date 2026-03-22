import { Router } from 'express';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/products';
import {
  validateProductBody,
  validateProductUpdateBody,
  validateProductId,
} from '../middlewares/validatons';

const productRouter = Router();

productRouter.get('/', getProducts);
productRouter.post('/', validateProductBody, createProduct);
productRouter.delete('/:productId', validateProductId, deleteProduct);
productRouter.patch('/:productId', validateProductId, validateProductUpdateBody, updateProduct);

export default productRouter;
