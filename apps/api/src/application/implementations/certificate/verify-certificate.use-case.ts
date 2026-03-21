import { Inject, Injectable } from '@nestjs/common'
import {
  IVerifyCertificateCommand,
  IVerifyCertificateResult,
  IVerifyCertificateUseCase,
} from 'src/application/contracts/certificate'
import { ICertificateRepository } from 'src/domain/ports/repositories'

@Injectable()
export class VerifyCertificateUseCase implements IVerifyCertificateUseCase {
  public constructor(
    @Inject(ICertificateRepository)
    private readonly certificateRepository: ICertificateRepository
  ) {}

  public async handle(
    command: IVerifyCertificateCommand
  ): Promise<IVerifyCertificateResult> {
    const certificate = await this.certificateRepository.findOne({
      where: { code: command.code },
      relations: ['user', 'course'],
    })
    if (!certificate) return { valid: false, certificate: null }

    return {
      valid: true,
      certificate: {
        code: certificate.code,
        issuedAt: certificate.issuedAt,
        student: {
          firstName: certificate.user.firstName,
          lastName: certificate.user.lastName,
        },
        course: {
          title: certificate.course.title,
          slug: certificate.course.slug,
        },
      },
    }
  }
}
