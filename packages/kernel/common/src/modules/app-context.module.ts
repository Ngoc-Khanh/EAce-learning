import { Global, Injectable, Module } from '@nestjs/common'

export interface IAppContext<IApplication extends object = any> {
  app: IApplication
  setApp(app: IApplication): void
  waitForApp(): Promise<IApplication>
}

export const IAppContext = Symbol('IAppContext')

@Injectable()
class AppContext implements IAppContext {
  private readonly waiter: Promise<void>
  private resolve: () => void
  private _app: any

  public constructor() {
    this.waiter = new Promise((res) => (this.resolve = res))
  }

  public get app(): any {
    if (!this._app) throw new Error('AppContext: app is not set')
    return this._app
  }

  public setApp(app: any): void {
    if (this._app) throw new Error('AppContext: app is already set')
    this._app = app
    this.resolve()
  }

  public async waitForApp(): Promise<any> {
    if (this._app) return this._app
    await this.waiter
    return this.app
  }
}

@Global()
@Module({
  providers: [{ provide: IAppContext, useClass: AppContext }],
  exports: [IAppContext],
})
export class AppContextModule {}
