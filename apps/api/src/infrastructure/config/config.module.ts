import { Global, Module } from '@nestjs/common';
import { IConfig } from 'src/domain/ports/config';
import {
  ConfigModule as ConfigModuleBase,
  ConfigService,
} from '@nestjs/config';
import { loadConfig } from './config.loader';
import { ConfigSchema } from './config.schema';

@Global()
@Module({
  imports: [
    ConfigModuleBase.forRoot({
      envFilePath: ['.env.local', '.env'],
      load: [loadConfig],
      validationSchema: ConfigSchema,
      validationOptions: { abortEarly: true },
      cache: true,
    }),
  ],
  providers: [
    {
      provide: IConfig,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): IConfig => {
        // @ts-ignore
        const config: IConfig = { ...configService.internalConfig };
        delete config['_PROCESS_ENV_VALIDATED'];

        return config;
      },
    },
  ],
  exports: [IConfig],
})
export class ConfigModule {}
