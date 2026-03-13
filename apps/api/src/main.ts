import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';

import { AppModule } from './app.module';
import { IConfig } from './domain/ports/config';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { bufferLogs: true },
  );

  const config = app.get<IConfig>(IConfig);

  app.enableShutdownHooks();

  await app.listen(config.port, '0.0.0.0');
}
bootstrap().catch(console.error);
