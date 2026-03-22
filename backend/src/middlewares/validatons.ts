import { celebrate, Joi } from 'celebrate';

export const validateProductBody = celebrate({
  body: Joi.object().keys({
    title: Joi.string().required().min(2).max(30)
      .messages({
        'string.base': 'Поле "title" должно быть строкой',
        'string.min': 'Минимальная длина поля "title1" - 2',
        'string.max': 'Максимальная длина поля "title" - 30',
        'any.required': 'Поле "title" обязательно для заполнения',
      }),
    image: Joi.object().keys({
      fileName: Joi.string().required().messages({
        'any.required': 'Поле "fileName" обязательно для заполнения',
      }),
      originalName: Joi.string().required().messages({
        'any.required': 'Поле "originalName" обязательно для заполнения',
      }),
    }).required(),
    category: Joi.string().required().messages({
      'any.required': 'Поле "category" обязательно для заполнения',
    }),
    description: Joi.string().allow(''),
    price: Joi.number().allow(null),
  }),
});

export const validateProductUpdateBody = celebrate({
  body: Joi.object().keys({
    title: Joi.string().min(2).max(30)
      .messages({
        'string.min': 'Минимальная длина поля "title" - 2',
        'string.max': 'Максимальная длина поля "title" - 30',
      }),
    image: Joi.object().keys({
      fileName: Joi.string(),
      originalName: Joi.string(),
    }),
    category: Joi.string(),
    description: Joi.string().allow(''),
    price: Joi.number().allow(null),
  }),
});

export const validateProductId = celebrate({
  params: Joi.object().keys({
    productId: Joi.string().hex().length(24).required()
      .messages({
        'string.hex': 'Передан не валидный ID товара',
        'string.length': 'Передан не валидный ID товара',
        'any.required': 'Передан не валидный ID товара',
      }),
  }),
});

export const validateOrderBody = celebrate({
  body: Joi.object().keys({
    payment: Joi.string().valid('card', 'online').required()
      .messages({
        'any.only': 'Некорректный способ оплаты. Допустимы: card, online',
        'any.required': 'Поле "payment" обязательно для заполнения',
      }),
    email: Joi.string().email().required()
      .messages({
        'string.email': 'Некорректный формат email',
        'any.required': 'Поле "email" обязательно для заполнения',
      }),
    phone: Joi.string().required().messages({
      'any.required': 'Поле "phone" обязательно для заполнения',
    }),
    address: Joi.string().required().messages({
      'any.required': 'Поле "address" обязательно для заполнения',
    }),
    total: Joi.number().required().messages({
      'any.required': 'Поле "total" обязательно для заполнения',
    }),
    items: Joi.array().items(Joi.string().hex().length(24)).min(1).required()
      .messages({
        'array.min': 'Список товаров не может быть пустым',
        'any.required': 'Поле "items" обязательно для заполнения',
      }),
  }),
});
