import { IAppContext } from '@eace-learning/lib.common/modules'
import { NestFactory } from '@nestjs/core'
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify'
import { AppModule } from './app.module'
import { IConfig } from './domain/ports/config'
import { SocketIoAdapter } from './infrastructure/adapter/socket-io.adapter'

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { bufferLogs: true }
  )

  const appContext = app.get<IAppContext>(IAppContext)
  appContext.setApp(app)

  const config = app.get<IConfig>(IConfig)

  const allowedOrigins = (process.env.CORS_ORIGINS ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })

  app.useWebSocketAdapter(new SocketIoAdapter(app))

  app.enableShutdownHooks()

  await app.listen(config.port, '0.0.0.0')
}
bootstrap().catch(console.error)
