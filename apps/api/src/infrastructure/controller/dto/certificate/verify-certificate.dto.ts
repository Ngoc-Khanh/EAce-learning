import { IVerifyCertificateResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsString } from 'class-validator'

export class VerifyCertificateParamDto {
  @ApiProperty({ example: 'CERT-XXXXXX' })
  @IsString()
  code: string
}

class CertificateStudentDto {
  @ApiProperty()
  firstName: string

  @ApiProperty()
  lastName: string
}

class CertificateCourseDto {
  @ApiProperty()
  title: string

  @ApiProperty()
  slug: string
}

class CertificateDetailDto {
  @ApiProperty()
  code: string

  @ApiProperty()
  issuedAt: Date

  @ApiProperty({ type: () => CertificateStudentDto })
  student: CertificateStudentDto

  @ApiProperty({ type: () => CertificateCourseDto })
  course: CertificateCourseDto
}

export class VerifyCertificateResponseDto
  implements IVerifyCertificateResponseDto
{
  @ApiProperty()
  valid: boolean

  @ApiProperty({ type: () => CertificateDetailDto, nullable: true })
  certificate: CertificateDetailDto | null
}
