import { IAppContext } from '@eace-learning/lib.common/modules'
import { DynamicModule, Inject, Module, OnModuleInit } from '@nestjs/common'
import { NestFastifyApplication } from '@nestjs/platform-fastify'
import { OptionAggregator } from './option-aggregator'
import {
  DefaultMultipartOptions,
  DefaultQueryStringOptions,
  IMultipartOptions,
  IQueryStringOptions,
} from './options'

@Module({})
export class FastifyUtilModule implements OnModuleInit {
  public constructor(
    @Inject(IAppContext)
    private readonly appContext: IAppContext,
    private readonly aggregator: OptionAggregator
  ) {}

  public async onModuleInit(): Promise<void> {
    const app: NestFastifyApplication = await this.appContext.waitForApp()

    const options = this.aggregator.getOptions()

    if (options.multipart) {
      const multipart = await import('@fastify/multipart').then(
        (m) => m.default
      )

      await app.register(
        <any>multipart,
        options.multipart === true ? DefaultMultipartOptions : options.multipart
      )
    }

    if (options.queryString) {
      const qs = await import('fastify-qs').then((m) => m.default)

      await app.register(
        <any>qs,
        options.queryString === true
          ? DefaultQueryStringOptions
          : options.queryString
      )
    }
  }

  public static forMultipart(options?: IMultipartOptions): DynamicModule {
    return {
      module: FastifyUtilModule,
      providers: [
        OptionAggregator,
        {
          provide: Symbol(),
          inject: [OptionAggregator],
          useFactory: (aggregator: OptionAggregator) =>
            aggregator.addOptions({
              multipart: options ?? true,
            }),
        },
      ],
    }
  }

  public static forQueryString(options?: IQueryStringOptions): DynamicModule {
    return {
      module: FastifyUtilModule,
      providers: [
        OptionAggregator,
        {
          provide: Symbol(),
          inject: [OptionAggregator],
          useFactory: (aggregator: OptionAggregator) =>
            aggregator.addOptions({
              queryString: options ?? true,
            }),
        },
      ],
    }
  }
}
