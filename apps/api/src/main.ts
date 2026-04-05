import { IAppContext } from '@eace-learning/lib.common/modules'
import multipart from '@fastify/multipart'
import { NestFactory } from '@nestjs/core'
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify'

import { AppModule } from './app.module'
import { IConfig } from './domain/ports/config'
import { SocketIoAdapter } from './infrastructure/adapter'

const MAX_FILE_SIZE = 500 * 1024 * 1024 // 500MB

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { bufferLogs: true }
  )

  // Register plugins
  const fastifyInstance = app.getHttpAdapter().getInstance()
  await fastifyInstance.register(multipart as any, {
    limits: {
      fileSize: MAX_FILE_SIZE,
    },
  })

  // App context
  const appContext = app.get<IAppContext>(IAppContext)
  appContext.setApp(app)

  // Config
  const config = app.get<IConfig>(IConfig)

  // CORS
  const allowedOrigins = (process.env.CORS_ORIGINS ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })

  // WebSocket
  app.useWebSocketAdapter(new SocketIoAdapter(app))

  // Graceful shutdown
  app.enableShutdownHooks()

  await app.listen(config.port, '0.0.0.0')
}
bootstrap().catch(console.error)
