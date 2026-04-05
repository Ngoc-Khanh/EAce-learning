import { ResponseDto } from '@eace-learning/lib.common/dto'
import {
  IGetMyCertificatesResponseDto,
  IVerifyCertificateResponseDto,
} from '@eace-learning/lib.types'
import {
  Controller,
  Get,
  Inject,
  Param,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiProduces,
  ApiTags,
} from '@nestjs/swagger'
import type { FastifyReply } from 'fastify'
import {
  IDownloadCertificateUseCase,
  IGetMyCertificatesUseCase,
  IVerifyCertificateUseCase,
} from 'src/application/contracts/certificate'
import { CurrentUser, JwtAuthGuard } from 'src/infrastructure/auth'
import {
  GetMyCertificatesResponseDto,
  VerifyCertificateResponseDto,
} from 'src/infrastructure/controller/dto'

@ApiTags('Certificate')
@Controller('api/eace-learning/certificates')
export class CertificateController {
  public constructor(
    @Inject(IGetMyCertificatesUseCase)
    private readonly getMyCertificatesUseCase: IGetMyCertificatesUseCase,
    @Inject(IVerifyCertificateUseCase)
    private readonly verifyCertificateUseCase: IVerifyCertificateUseCase,
    @Inject(IDownloadCertificateUseCase)
    private readonly downloadCertificateUseCase: IDownloadCertificateUseCase
  ) {}

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get my certificates' })
  @ApiOkResponse({ type: GetMyCertificatesResponseDto })
  public async getMyCertificates(
    @CurrentUser('globalId') userGlobalId: string
  ): Promise<ResponseDto<IGetMyCertificatesResponseDto>> {
    const result = await this.getMyCertificatesUseCase.handle({ userGlobalId })
    return ResponseDto.create<IGetMyCertificatesResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get('verify/:code')
  @ApiOperation({ summary: 'Verify a certificate by code (public)' })
  @ApiOkResponse({ type: VerifyCertificateResponseDto })
  public async verifyCertificate(
    @Param('code') code: string
  ): Promise<ResponseDto<IVerifyCertificateResponseDto>> {
    const result = await this.verifyCertificateUseCase.handle({ code })
    return ResponseDto.create<IVerifyCertificateResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }

  @Get(':code/pdf')
  @ApiOperation({ summary: 'Download or preview certificate as PDF (public)' })
  @ApiProduces('application/pdf')
  public async downloadCertificatePdf(
    @Param('code') code: string,
    @Query('inline') inline: string,
    @Res() reply: FastifyReply
  ): Promise<void> {
    const result = await this.downloadCertificateUseCase.handle({ code })
    const disposition =
      inline === 'true'
        ? `inline; filename="${result.fileName}"`
        : `attachment; filename="${result.fileName}"`

    reply
      .header('Content-Type', 'application/pdf')
      .header('Content-Disposition', disposition)
      .send(result.pdfBuffer)
  }
}
