import { Global, Module } from '@nestjs/common'
import { IUploadService } from 'src/domain/ports/upload'
import { CloudinaryService } from './cloudinary.service'

@Global()
@Module({
  providers: [{ provide: IUploadService, useClass: CloudinaryService }],
  exports: [IUploadService],
})
export class UploadModule {}
