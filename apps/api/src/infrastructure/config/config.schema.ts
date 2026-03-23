import * as Joi from 'joi'

interface IConfigSchema {
  PORT: number
  DATABASE_URI: string
  REDIS_URI: string
  DOCUMENT_STORE_URI: string
  JWT_SECRET: string
  JWT_EXPIRES_IN: number
}

export const ConfigSchema = Joi.object<IConfigSchema>({
  PORT: Joi.number().port().default(8000),
  DATABASE_URI: Joi.string()
    .uri({ scheme: ['postgres', 'postgress'] })
    .required(),
  REDIS_URI: Joi.string()
    .uri({ scheme: ['redis'] })
    .required(),
  DOCUMENT_STORE_URI: Joi.string().uri().required(),
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRES_IN: Joi.number().default(3600),
})
