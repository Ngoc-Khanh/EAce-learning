import {
  DynamicModule,
  INestApplication,
  Inject,
  Logger,
  Module,
  OnModuleInit,
} from '@nestjs/common'
import {
  AppContextModule,
  IAppContext,
} from '@eace-learning/lib.common/modules'

@Module({})
export class LoggerModule implements OnModuleInit {
  public constructor(
    @Inject(IAppContext)
    private readonly appContext: IAppContext
  ) {}

  public async onModuleInit(): Promise<void> {
    const app: INestApplication = await this.appContext.waitForApp()
    app.useLogger(app.get(Logger))
    app.flushLogs()
  }

  public static forRoot(): DynamicModule {
    return {
      global: true,
      module: LoggerModule,
      imports: [AppContextModule],
      providers: [Logger],
      exports: [Logger],
    }
  }
}
