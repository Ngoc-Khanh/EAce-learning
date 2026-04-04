import { ResponseDto } from '@eace-learning/lib.common/dto'
import { IUploadResponseDto, UserRole } from '@eace-learning/lib.types'
import {
  BadRequestException,
  Controller,
  Inject,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common'
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger'
import { Throttle } from '@nestjs/throttler'
import type { FastifyRequest } from 'fastify'
import { IUploadService, UploadResourceTypes } from 'src/domain/ports/upload'
import { JwtAuthGuard, Roles, RolesGuard } from 'src/infrastructure/auth'

// Mime type → resource type mapping
const ALLOWED_TYPES: Record<string, UploadResourceTypes> = {
  'image/jpeg': UploadResourceTypes.IMAGE,
  'image/png': UploadResourceTypes.IMAGE,
  'image/webp': UploadResourceTypes.IMAGE,
  'image/gif': UploadResourceTypes.IMAGE,
  'video/mp4': UploadResourceTypes.VIDEO,
  'video/webm': UploadResourceTypes.VIDEO,
  'video/quicktime': UploadResourceTypes.VIDEO,
}

// Mime type → folder mapping
const FOLDER_MAP: Record<UploadResourceTypes, string> = {
  [UploadResourceTypes.IMAGE]: 'images',
  [UploadResourceTypes.VIDEO]: 'videos',
}

@ApiTags('Upload')
@Controller('api/eace-learning/upload')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.INSTRUCTOR, UserRole.ADMIN)
export class UploadController {
  public constructor(
    @Inject(IUploadService)
    private readonly uploadService: IUploadService
  ) {}

  @Post()
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload image or video (Instructor/Admin)' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  public async upload(
    @Req() req: FastifyRequest
  ): Promise<ResponseDto<IUploadResponseDto>> {
    const data = await req.file()
    if (!data) throw new BadRequestException('No file uploaded')

    const mimeType = data.mimetype
    const resourceType = ALLOWED_TYPES[mimeType]
    if (!resourceType) {
      throw new BadRequestException(
        `File type "${mimeType}" is not allowed. Allowed: ${Object.keys(ALLOWED_TYPES).join(', ')}`
      )
    }

    const fileBuffer = await data.toBuffer()
    const folder = FOLDER_MAP[resourceType]

    const result = await this.uploadService.upload(fileBuffer, {
      folder,
      resourceType,
    })

    return ResponseDto.create<IUploadResponseDto>()
      .succeed()
      .attach(result)
      .build()
  }
}
