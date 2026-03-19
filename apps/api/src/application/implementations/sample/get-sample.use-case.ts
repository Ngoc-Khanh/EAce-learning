import { Inject, Injectable } from '@nestjs/common'
import {
  IGetSampleCommand,
  IGetSampleResult,
  IGetSampleUseCase,
} from 'src/application/contracts/sample'
import { SampleNotFoundException } from 'src/domain/exceptions'
import { ISampleRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetSampleUseCase implements IGetSampleUseCase {
  public constructor(
    @Inject(ISampleRepository)
    private readonly sampleRepository: ISampleRepository
  ) {}

  public async handle(command: IGetSampleCommand): Promise<IGetSampleResult> {
    const sample = await this.sampleRepository.findOneBy({
      globalId: command.globalId,
    })
    if (!sample) throw new SampleNotFoundException(command.globalId)

    return { sample }
  }
}
