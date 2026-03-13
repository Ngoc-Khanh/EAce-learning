import { Inject, Logger, Module, OnModuleInit } from '@nestjs/common';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { IConfig } from './domain/ports/config';
import { ApplicationModule } from './application/application.module';

@Module({
  imports: [ApplicationModule, InfrastructureModule],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  public constructor(
    @Inject(IConfig)
    private readonly config: IConfig,
  ) {}

  public onModuleInit(): void {
    const port = this.config.port;

    this.logger.log(`Application started @:${port}`);
  }
}
