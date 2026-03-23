import { IGetMyCertificatesResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

class CertificateCourseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  slug: string
}

class CertificateItemDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  code: string

  @ApiProperty()
  issuedAt: Date

  @ApiProperty({ type: () => CertificateCourseDto })
  course: CertificateCourseDto
}

export class GetMyCertificatesResponseDto
  implements IGetMyCertificatesResponseDto
{
  @ApiProperty({ type: [CertificateItemDto] })
  certificates: CertificateItemDto[]
}
