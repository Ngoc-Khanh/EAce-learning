import { Injectable } from '@nestjs/common'
import { IFastifyOptions } from './options'

@Injectable()
export class OptionAggregator {
  private readonly options: IFastifyOptions = {}

  public addOptions(options: IFastifyOptions): void {
    Object.assign(this.options, options)
  }

  public getOptions(): IFastifyOptions {
    return this.options
  }
}
