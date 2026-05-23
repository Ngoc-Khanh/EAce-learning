import * as Joi from 'joi'

interface IConfigSchema {
  PORT: number
  DATABASE_URI: string
  REDIS_URI: string
  CLOUDINARY_URI: string
  DOCUMENT_STORE_URI: string
  JWT_SECRET: string
  JWT_EXPIRES_IN: number
  SMTP_HOST: string
  SMTP_PORT: number
  SMTP_USER: string
  SMTP_PASS: string
  FRONTEND_URL: string
}

export const ConfigSchema = Joi.object<IConfigSchema>({
  PORT: Joi.number().port().default(8000),
  DATABASE_URI: Joi.string()
    .uri({ scheme: ['postgres', 'postgresql'] })
    .required(),
  REDIS_URI: Joi.string()
    .uri({ scheme: ['redis'] })
    .required(),
  CLOUDINARY_URI: Joi.string()
    .uri({ scheme: ['cloudinary'] })
    .required(),
  DOCUMENT_STORE_URI: Joi.string().uri().required(),
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRES_IN: Joi.number().default(3600),
  SMTP_HOST: Joi.string().default('smtp.gmail.com'),
  SMTP_PORT: Joi.number().default(587),
  SMTP_USER: Joi.string().required(),
  SMTP_PASS: Joi.string().required(),
  FRONTEND_URL: Joi.string().uri().default('http://localhost:3000'),
})
