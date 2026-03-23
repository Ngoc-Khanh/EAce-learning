import { Inject, Injectable } from '@nestjs/common'
import {
  IGetMyCertificatesCommand,
  IGetMyCertificatesResult,
  IGetMyCertificatesUseCase,
} from 'src/application/contracts/certificate'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  ICertificateRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'
import { ICertificateEntity } from '@eace-learning/lib.types'

@Injectable()
export class GetMyCertificatesUseCase implements IGetMyCertificatesUseCase {
  public constructor(
    @Inject(ICertificateRepository)
    private readonly certificateRepository: ICertificateRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IGetMyCertificatesCommand
  ): Promise<IGetMyCertificatesResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const certificates = await this.certificateRepository.find({
      where: { userId: user.id },
      relations: ['course'],
      order: { issuedAt: 'DESC' },
    })

    return {
      certificates: certificates.map((cert: ICertificateEntity) => ({
        globalId: cert.globalId,
        code: cert.code,
        issuedAt: cert.issuedAt,
        course: {
          globalId: cert.course.globalId,
          title: cert.course.title,
          slug: cert.course.slug,
        },
      })),
    }
  }
}
