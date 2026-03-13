import * as Joi from 'joi';

interface IConfigSchema {
  PORT: number;
}

export const ConfigSchema = Joi.object<IConfigSchema>({
  PORT: Joi.number().port().default(8000),
});
