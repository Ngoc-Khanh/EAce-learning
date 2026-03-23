import {
  Controller,
  DynamicModule,
  Get,
  Header,
  HttpStatus,
  INestApplication,
  Inject,
  Injectable,
  Module,
  OnModuleInit,
  Redirect,
} from '@nestjs/common'
import {
  ApiExcludeController,
  DocumentBuilder,
  SwaggerModule,
} from '@nestjs/swagger'
import { apiReference } from '@scalar/nestjs-api-reference'
import { IModuleAsyncOptions } from './module-async-options'

@Injectable()
class DocsRegistry {
  private readonly docsRoute: string

  public constructor() {
    const now = Date.now()
    this.docsRoute = `/docs_${now}`
  }

  public getDocsRoute(): string {
    return this.docsRoute
  }
}

@ApiExcludeController()
@Controller('/docs')
class DocsController {
  public constructor(private readonly docsRegistry: DocsRegistry) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  @Redirect('', HttpStatus.TEMPORARY_REDIRECT)
  public redirectToDocs() {
    return {
      url: this.docsRegistry.getDocsRoute(),
    }
  }
}

type AppProvider =
  | INestApplication
  | (() => INestApplication)
  | (() => Promise<INestApplication>)

interface IDocsModuleOpts {
  title: string
  description: string
  version: string
  app: AppProvider
}

const IDocsModuleOpts = Symbol('IDocsModuleOpts')

@Module({})
export class DocsModule implements OnModuleInit {
  public static forRootAsync(
    opts: IModuleAsyncOptions<IDocsModuleOpts>
  ): DynamicModule {
    return {
      global: opts.global,
      module: DocsModule,
      imports: opts.imports ?? [],
      providers: [
        DocsRegistry,
        {
          provide: IDocsModuleOpts,
          useFactory: opts.useFactory,
          inject: opts.inject,
        },
        {
          provide: 'TITLE',
          inject: [IDocsModuleOpts],
          useFactory: (o: IDocsModuleOpts) => o.title,
        },
        {
          provide: 'DESCRIPTION',
          inject: [IDocsModuleOpts],
          useFactory: (o: IDocsModuleOpts) => o.description,
        },
        {
          provide: 'VERSION',
          inject: [IDocsModuleOpts],
          useFactory: (o: IDocsModuleOpts) => o.version,
        },
        {
          provide: 'APP',
          inject: [IDocsModuleOpts],
          useFactory: (o: IDocsModuleOpts) => o.app,
        },
      ],
      controllers: [DocsController],
    }
  }

  public constructor(
    private readonly docsRegistry: DocsRegistry,
    @Inject('TITLE') private readonly title: string,
    @Inject('DESCRIPTION') private readonly description: string,
    @Inject('VERSION') private readonly version: string,
    @Inject('APP') private readonly app: AppProvider
  ) {}

  public async onModuleInit() {
    const config = new DocumentBuilder()
      .setTitle(this.title)
      .setDescription(this.description)
      .setVersion(this.version)
      .addBearerAuth()
      .build()

    const app = typeof this.app === 'function' ? await this.app() : this.app

    const document = SwaggerModule.createDocument(app, config)
    const docsRoute = this.docsRegistry.getDocsRoute()

    SwaggerModule.setup(docsRoute, app, document, {
      jsonDocumentUrl: '/docs/json',
      ui: false,
      swaggerUiEnabled: false,
    })

    if (process.env.NODE_ENV !== 'production') {
      app.use(
        docsRoute,
        apiReference({
          theme: 'deepSpace',
          content: document,
          withFastify: true,
          metaData: {
            title: this.title,
          },
        })
      )
    }
  }
}
